import { NextRequest, NextResponse } from 'next/server'

const MAIS_URL = 'https://maisportal.tuke.sk/portal/rozvrhy.mais'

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

  // Row index 2 has time slot headers (row 0 = sizing, row 1 = "Deň" + "HODINY")
  const timeSlots: string[] = []
  const thMatches = [...rows[2].matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)]
  for (const th of thMatches) {
    const text = th[1].replace(/<[^>]*>/g, '').trim()
    if (text) timeSlots.push(text)
  }

  // Day rows start at index 3
  const dayNames = ['Pondelok', 'Utorok', 'Streda', 'Štvrtok', 'Piatok', 'Sobota', 'Nedeľa']
  const days: ScheduleDay[] = []

  for (let i = 3; i < rows.length; i++) {
    const row = rows[i]

    // Check if this is a day row (has orange_bold class)
    const dayMatch = row.match(/<td class="orange_bold">(.*?)<\/td>/)
    if (!dayMatch) continue

    const dayName = dayMatch[1].trim()
    if (!dayNames.includes(dayName)) continue

    // Get all td elements after the day name cell
    const afterDay = row.substring(row.indexOf('</td>') + 5)
    const cells = [...afterDay.matchAll(/<td([^>]*)>([\s\S]*?)<\/td>/g)]

    const entries: ScheduleEntry[] = []
    let colPos = 0

    for (const cell of cells) {
      const attrs = cell[1]
      const content = cell[2].trim()

      const colspanMatch = attrs.match(/colspan="(\d+)"/)
      const span = colspanMatch ? parseInt(colspanMatch[1], 10) : 1

      if (content && content !== '&nbsp;') {
        const entry = parseCellContent(content, colPos, span)
        if (entry) entries.push(entry)
      }

      colPos += span
    }

    days.push({ name: dayName, entries })
  }

  return { timeSlots, days }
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

  // Typical structure: Subject, Code, Room, Teacher, Type, Note
  // Sometimes there may be fewer parts
  return {
    startSlot,
    span,
    subject: parts[0] || '',
    code: parts[1] || '',
    room: parts[2] || '',
    teacher: parts[3] || '',
    type: parts[4] || '',
    note: parts[5] || '',
  }
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ maisId: string }> },
) {
  const { maisId } = await params

  if (!maisId || !/^\d+$/.test(maisId)) {
    return NextResponse.json({ error: 'Invalid MAIS ID' }, { status: 400 })
  }

  try {
    const body = new URLSearchParams({
      akcia: 'zobraz_rozvrh',
      reportFormat: 'html',
      zvolenyZamestnanecId: maisId,
    })

    const response = await fetch(MAIS_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: body.toString(),
      next: { revalidate: 3600 },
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

    return NextResponse.json(schedule, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Failed to fetch schedule' }, { status: 500 })
  }
}
