'use client'

import React, { useEffect, useState } from 'react'
import type { ScheduleData, ScheduleEntry } from '@/app/(payload)/api/schedule/[maisId]/route'

interface ScheduleTableProps {
  maisId: string
  locale: string
  type?: 'subject'
  semester?: string
}

const typeLabels: Record<string, Record<string, string>> = {
  P: { sk: 'Prednáška', en: 'Lecture' },
  CL: { sk: 'Laboratórne cvičenie', en: 'Lab' },
  CN: { sk: 'Numerické cvičenie', en: 'Numerical Exercise' },
  S: { sk: 'Seminár', en: 'Seminar' },
  PP: { sk: 'Projektová práca', en: 'Project Work' },
}

const dayTranslations: Record<string, string> = {
  Pondelok: 'Monday',
  Utorok: 'Tuesday',
  Streda: 'Wednesday',
  Štvrtok: 'Thursday',
  Piatok: 'Friday',
  Sobota: 'Saturday',
  Nedeľa: 'Sunday',
}

function getTypeColor(type: string): { cell: string; legend: string } {
  switch (type) {
    case 'P':
      return { cell: 'bg-blue-50 border-blue-300 text-blue-900', legend: 'bg-blue-400' }
    case 'CL':
      return { cell: 'bg-green-50 border-green-300 text-green-900', legend: 'bg-green-400' }
    case 'CN':
      return { cell: 'bg-teal-50 border-teal-300 text-teal-900', legend: 'bg-teal-400' }
    case 'S':
      return { cell: 'bg-amber-50 border-amber-300 text-amber-900', legend: 'bg-amber-400' }
    case 'PP':
      return { cell: 'bg-purple-50 border-purple-300 text-purple-900', legend: 'bg-purple-400' }
    default:
      return { cell: 'bg-secondary border-border text-foreground', legend: 'bg-muted-foreground' }
  }
}

/** Split entries into non-overlapping rows */
function splitIntoRows(entries: ScheduleEntry[]): ScheduleEntry[][] {
  const sorted = [...entries].sort((a, b) => a.startSlot - b.startSlot)
  const rows: ScheduleEntry[][] = []

  for (const entry of sorted) {
    // Find the first row where this entry doesn't overlap
    let placed = false
    for (const row of rows) {
      const lastEntry = row[row.length - 1]
      if (lastEntry.startSlot + lastEntry.span <= entry.startSlot) {
        row.push(entry)
        placed = true
        break
      }
    }
    if (!placed) {
      rows.push([entry])
    }
  }

  return rows
}

export function ScheduleTable({ maisId, locale, type, semester }: ScheduleTableProps) {
  const [data, setData] = useState<ScheduleData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams()
    if (type === 'subject') params.set('type', 'subject')
    if (semester) params.set('semester', semester)
    const qs = params.toString()
    const url = `/api/schedule/${maisId}${qs ? `?${qs}` : ''}`
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then((d: ScheduleData) => setData(d))
      .catch(() => setError(locale === 'sk' ? 'Nepodarilo sa načítať rozvrh' : 'Failed to load schedule'))
      .finally(() => setLoading(false))
  }, [maisId, locale, type, semester])

  if (loading) {
    return (
      <div className="animate-pulse space-y-3">
        <div className="h-8 bg-muted rounded w-full" />
        <div className="h-24 bg-muted rounded w-full" />
        <div className="h-24 bg-muted rounded w-full" />
      </div>
    )
  }

  if (error || !data) {
    return (
      <p className="text-sm text-muted-foreground">
        {error || (locale === 'sk' ? 'Rozvrh nie je k dispozícii' : 'Schedule not available')}
      </p>
    )
  }

  // Filter to only days that have entries
  const activeDays = data.days.filter((d) => d.entries.length > 0)

  if (activeDays.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        {locale === 'sk' ? 'Žiadne hodiny v rozvrhu' : 'No classes in schedule'}
      </p>
    )
  }

  // Find the min and max time slot indices used
  let minSlot = data.timeSlots.length
  let maxSlot = 0
  for (const day of activeDays) {
    for (const entry of day.entries) {
      if (entry.startSlot < minSlot) minSlot = entry.startSlot
      const end = entry.startSlot + entry.span
      if (end > maxSlot) maxSlot = end
    }
  }

  // Clamp maxSlot to timeSlots length
  if (maxSlot > data.timeSlots.length) maxSlot = data.timeSlots.length

  const visibleSlots = data.timeSlots.slice(minSlot, maxSlot)

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto -mx-4 px-4">
        <table className="w-full border-collapse text-xs min-w-[600px]">
          <thead>
            <tr>
              <th className="py-2 px-3 text-left font-semibold text-foreground bg-muted border border-border w-24">
                {locale === 'sk' ? 'Deň' : 'Day'}
              </th>
              {visibleSlots.map((slot, i) => (
                <th
                  key={i}
                  className="py-2 px-1 text-center font-medium text-foreground bg-muted border border-border whitespace-nowrap"
                >
                  {slot}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activeDays.map((day) => (
              <ScheduleDayRows
                key={day.name}
                day={day}
                minSlot={minSlot}
                maxSlot={maxSlot}
                locale={locale}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend — only show types present in the schedule */}
      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        {(() => {
          const usedTypes = new Set<string>()
          for (const day of activeDays) {
            for (const entry of day.entries) {
              if (entry.type) usedTypes.add(entry.type)
            }
          }
          return [...usedTypes].sort().map((t) => {
            const { legend: legendBg } = getTypeColor(t)
            const label = typeLabels[t]?.[locale] || t
            return (
              <span key={t} className="flex items-center gap-1.5">
                <span className={`inline-block w-3 h-3 rounded-sm ${legendBg}`} />
                {label}
              </span>
            )
          })
        })()}
      </div>

      <p className="text-xs text-muted-foreground">
        {locale === 'sk' ? 'Zdroj: ' : 'Source: '}
        <a
          href="https://maisportal.tuke.sk/portal/rozvrhy.mais"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          MAIS Portal TUKE
        </a>
      </p>
    </div>
  )
}

function ScheduleDayRows({
  day,
  minSlot,
  maxSlot,
  locale,
}: {
  day: { name: string; entries: ScheduleEntry[] }
  minSlot: number
  maxSlot: number
  locale: string
}) {
  const totalCols = maxSlot - minSlot
  const dayLabel = locale === 'sk' ? day.name : dayTranslations[day.name] || day.name

  // Split overlapping entries into non-overlapping rows
  const entryRows = splitIntoRows(day.entries)

  return (
    <>
      {entryRows.map((rowEntries, rowIdx) => {
        const cells = buildRowCells(rowEntries, minSlot, totalCols, locale)
        return (
          <tr key={`${day.name}-${rowIdx}`}>
            {rowIdx === 0 && (
              <td
                rowSpan={entryRows.length}
                className="py-2 px-3 font-semibold text-primary border border-border bg-background whitespace-nowrap"
              >
                {dayLabel}
              </td>
            )}
            {cells}
          </tr>
        )
      })}
    </>
  )
}

function buildRowCells(
  entries: ScheduleEntry[],
  minSlot: number,
  totalCols: number,
  locale: string,
): React.ReactNode[] {
  const cells: React.ReactNode[] = []
  let col = 0
  const sorted = [...entries].sort((a, b) => a.startSlot - b.startSlot)

  for (const entry of sorted) {
    const relStart = entry.startSlot - minSlot
    const span = Math.min(entry.span, totalCols - relStart)

    // Fill empty cells before this entry
    if (relStart > col) {
      cells.push(
        <td
          key={`empty-${col}`}
          colSpan={relStart - col}
          className="border border-border bg-background"
        />,
      )
    }

    const { cell: colorClass } = getTypeColor(entry.type)
    const typeLabel = typeLabels[entry.type]?.[locale] || entry.type

    cells.push(
      <td
        key={`entry-${entry.startSlot}`}
        colSpan={span}
        className={`border p-1.5 align-top ${colorClass}`}
      >
        <div className="font-semibold leading-tight">{entry.subject}</div>
        <div className="mt-0.5 text-[10px] opacity-80">{typeLabel}</div>
        <div className="mt-0.5 text-[10px] opacity-70">{entry.room}</div>
        {entry.note && <div className="mt-0.5 text-[10px] opacity-60 italic">{entry.note}</div>}
      </td>,
    )

    col = relStart + span
  }

  // Fill remaining empty cells
  if (col < totalCols) {
    cells.push(
      <td
        key="empty-end"
        colSpan={totalCols - col}
        className="border border-border bg-background"
      />,
    )
  }

  return cells
}
