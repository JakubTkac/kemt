import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

const MAIS_URL = 'https://maisportal.tuke.sk/portal/rozvrhy.mais'

// In-memory cache: key = "maisId:type:periodId", value = parsed schedule + timestamp
const CACHE_TTL = 24 * 60 * 60 * 1000 // 24 hours
const scheduleCache = new Map<string, { data: ScheduleData; fetchedAt: number }>()

export interface ScheduleEntry {
  startSlot: number
  span: number
  subject: string
  code: string
  room: string
  teacher: string
  type: string
  note: string
}

export interface ScheduleDay {
  name: string
  entries: ScheduleEntry[]
}

export interface ScheduleData {
  timeSlots: string[]
  days: ScheduleDay[]
}

function parseScheduleHTML(html: string): ScheduleData | null {
  // Extract the Page_2 table
  const page2Match = html.match(/<table class="Page_2">([\s\S]*?)<\/table>/)
  if (!page2Match) return null

  const tableContent = page2Match[1]

  // Extract all rows
  const rows = [...tableContent.matchAll(/<tr>([\s\S]*?)<\/tr>/g)].map((m) => m[1])
  if (rows.length < 4) return null

  // Row 2 has time slot headers (row 0 = sizing, row 1 = "Deň"+"HODINY", rows 2-4 = time headers)
  // Build a column-to-time mapping that accounts for colspan
  const columnToTime: Record<number, string> = {}
  const timeSlots: string[] = []
  const timeToSlot: Record<string, number> = {}

  const thMatches = [...rows[2].matchAll(/<th([^>]*)>([\s\S]*?)<\/th>/g)]
  let headerCol = 0
  for (const th of thMatches) {
    const attrs = th[1]
    const text = th[2].replace(/<[^>]*>/g, '').trim()
    const colspanMatch = attrs.match(/colspan="(\d+)"/)
    const span = colspanMatch ? parseInt(colspanMatch[1], 10) : 1

    if (text) {
      for (let c = headerCol; c < headerCol + span; c++) {
        columnToTime[c] = text
      }
      if (!(text in timeToSlot)) {
        timeToSlot[text] = timeSlots.length
        timeSlots.push(text)
      }
    }

    headerCol += span
  }

  // Helper: extract entries from a row's data cells (after the day name cell or all cells for continuation rows)
  function extractEntries(cellsHtml: string): ScheduleEntry[] {
    const cells = [...cellsHtml.matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)]
    const entries: ScheduleEntry[] = []
    let colPos = 0

    for (const cell of cells) {
      const attrs = cell[1]
      const content = cell[2].trim()
      const colspanMatch = attrs.match(/colspan="(\d+)"/)
      const rawSpan = colspanMatch ? parseInt(colspanMatch[1], 10) : 1

      if (content && content !== '&nbsp;' && content.includes('<b>')) {
        // Map raw column position to time slot index
        const startTime = columnToTime[colPos]
        if (startTime) {
          // Find the last time slot covered by this entry
          let lastTime = startTime
          for (let c = colPos; c < colPos + rawSpan; c++) {
            if (columnToTime[c]) lastTime = columnToTime[c]
          }
          const startSlot = timeToSlot[startTime]
          const endSlot = timeToSlot[lastTime]
          const slotSpan = endSlot - startSlot + 1

          const entry = parseCellContent(content, startSlot, slotSpan)
          if (entry) entries.push(entry)
        }
      }

      colPos += rawSpan
    }

    return entries
  }

  // Parse day rows — handle rowspan for days that span multiple <tr> rows
  const dayNames = ['Pondelok', 'Utorok', 'Streda', 'Štvrtok', 'Piatok', 'Sobota', 'Nedeľa']
  const days: ScheduleDay[] = []
  let pendingDay: ScheduleDay | null = null
  let remainingRowspan = 0

  for (let i = 3; i < rows.length; i++) {
    const row = rows[i]

    // Check if this is a day row (has orange_bold class, possibly with other attrs like rowspan)
    const dayMatch = row.match(/<td[^>]*class="orange_bold"[^>]*>(.*?)<\/td>/)

    if (dayMatch) {
      // Save any previous pending day
      if (pendingDay) {
        days.push(pendingDay)
        pendingDay = null
      }

      const dayName = dayMatch[1].trim()
      if (!dayNames.includes(dayName)) continue

      // Check for rowspan on the day cell
      const rowspanMatch = row.match(/<td[^>]*rowspan="(\d+)"[^>]*class="orange_bold"/)
        || row.match(/<td[^>]*class="orange_bold"[^>]*rowspan="(\d+)"/)
      remainingRowspan = rowspanMatch ? parseInt(rowspanMatch[1], 10) - 1 : 0

      // Get data cells after the day name cell
      const afterDay = row.substring(row.indexOf('</td>') + 5)
      const entries = extractEntries(afterDay)

      pendingDay = { name: dayName, entries }
    } else if (remainingRowspan > 0 && pendingDay) {
      // Continuation row for a multi-row day (e.g., Thursday with rowspan=2)
      // All cells in this row are data cells (day column is covered by rowspan)
      const entries = extractEntries(row)
      pendingDay.entries.push(...entries)
      remainingRowspan--
    }
  }

  // Don't forget the last pending day
  if (pendingDay) {
    days.push(pendingDay)
  }

  return { timeSlots, days }
}

// Known type codes and full-name-to-code mapping (employee schedules use full names)
const TYPE_CODES = new Set(['P', 'CL', 'CN', 'S', 'PP'])
const TYPE_NAME_TO_CODE: Record<string, string> = {
  'Prednáška': 'P',
  'Lecture': 'P',
  'Laboratórne cvičenie': 'CL',
  'Laboratory exercise': 'CL',
  'Numerické cvičenie': 'CN',
  'Cvičenie numerické': 'CN',
  'Numerical exercise': 'CN',
  'Seminár': 'S',
  'Seminar': 'S',
  'Projektová práca': 'PP',
  'Project work': 'PP',
}

function resolveTypeCode(value: string): string {
  if (TYPE_CODES.has(value)) return value
  if (TYPE_NAME_TO_CODE[value]) return TYPE_NAME_TO_CODE[value]
  return ''
}

function parseCellContent(
  html: string,
  startSlot: number,
  span: number,
): ScheduleEntry | null {
  // Strip HTML tags but preserve structure by splitting on <br/>
  const parts = html
    .split(/<br\s*\/?>/)
    .map((p) => p.replace(/<[^>]*>/g, '').trim())
    .filter((p) => p.length > 0)

  if (parts.length < 2) return null

  // Positional parse: Subject, Code, Room, Teacher, Type, Note
  const entry: ScheduleEntry = {
    startSlot,
    span,
    subject: parts[0] || '',
    code: parts[1] || '',
    room: parts[2] || '',
    teacher: parts[3] || '',
    type: parts[4] || '',
    note: parts[5] || '',
  }

  // Check if positional type is a known code — subject schedule format
  const resolved = resolveTypeCode(entry.type)
  if (resolved) {
    entry.type = resolved
    return entry
  }

  // Otherwise scan ALL parts for a type code or full name (employee schedule format)
  for (const part of parts) {
    const code = resolveTypeCode(part)
    if (code) {
      entry.type = code
      return entry
    }
  }

  // No type found — clear to avoid showing garbage
  entry.type = ''
  return entry
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ maisId: string }> },
) {
  const { maisId } = await params
  const type = request.nextUrl.searchParams.get('type')
  const semester = request.nextUrl.searchParams.get('semester')

  if (!maisId || !/^\d+$/.test(maisId)) {
    return NextResponse.json({ error: 'Invalid MAIS ID' }, { status: 400 })
  }

  try {
    // Resolve MAIS settings and period ID (shared by both branches)
    const payload = await getPayload({ config: configPromise })
    const settings = await payload.findGlobal({ slug: 'mais-settings' })

    const facultyId = (settings.facultyId as string) || ''
    const departmentId = (settings.departmentId as string) || ''
    const winterPeriodId = (settings.winterPeriodId as string) || ''
    const summerPeriodId = (settings.summerPeriodId as string) || ''

    let periodId = ''
    if (semester === 'ZS') {
      periodId = winterPeriodId
    } else if (semester === 'LS') {
      periodId = summerPeriodId
    } else if (type === 'subject') {
      // Subject schedules require explicit semester — default to summer
      periodId = summerPeriodId
    } else {
      // Employee: auto-detect based on current month (Sep-Jan = winter, Feb-Aug = summer)
      const month = new Date().getMonth()
      periodId = month >= 1 && month <= 7 ? summerPeriodId : winterPeriodId
    }

    if (!periodId) {
      return NextResponse.json(
        { error: 'Period ID not configured in MAIS Settings' },
        { status: 500 },
      )
    }

    // Check cache
    const cacheKey = `${maisId}:${type || 'employee'}:${periodId}`
    const cached = scheduleCache.get(cacheKey)

    if (cached && Date.now() - cached.fetchedAt < CACHE_TTL) {
      return NextResponse.json(cached.data, {
        headers: {
          'Cache-Control': 'public, max-age=86400',
          'X-Cache': 'HIT',
        },
      })
    }

    // Build MAIS request
    let body: URLSearchParams

    if (type === 'subject') {
      const fetchParams: Record<string, string> = {
        akcia: 'zobraz_rozvrh',
        reportFormat: 'html',
        searchRadio: 'PS',
        typRadio: 'typ_tyzdenny',
        zvolenyPredmetStudiaId: maisId,
        zvoleneObdobieId: periodId,
      }
      if (facultyId) fetchParams.zvolenaFakultaId = facultyId
      if (departmentId) fetchParams.zvolenePracoviskoId = departmentId

      body = new URLSearchParams(fetchParams)
    } else {
      const fetchParams: Record<string, string> = {
        akcia: 'zobraz_rozvrh',
        reportFormat: 'html',
        searchRadio: 'P',
        typRadio: 'typ_tyzdenny',
        zvolenyZamestnanecId: maisId,
        zvoleneObdobieId: periodId,
      }

      body = new URLSearchParams(fetchParams)
    }

    const response = await fetch(MAIS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
    })

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch schedule from MAIS' },
        { status: 502 },
      )
    }

    const html = await response.text()
    const schedule = parseScheduleHTML(html)

    if (!schedule) {
      return NextResponse.json({ error: 'Could not parse schedule' }, { status: 502 })
    }

    // Store in cache
    scheduleCache.set(cacheKey, { data: schedule, fetchedAt: Date.now() })

    return NextResponse.json(schedule, {
      headers: {
        'Cache-Control': 'public, max-age=86400',
        'X-Cache': 'MISS',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch schedule' }, { status: 500 })
  }
}
