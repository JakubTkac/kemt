'use client'

import React, { useEffect, useState } from 'react'
import type { ScheduleData, ScheduleEntry } from '@/app/(payload)/api/schedule/[maisId]/route'

export interface ScheduleTranslations {
  dayLabel?: string | null
  typeLecture?: string | null
  typeLab?: string | null
  typeNumerical?: string | null
  typeSeminar?: string | null
  typeProject?: string | null
  loadError?: string | null
  notAvailable?: string | null
  noClasses?: string | null
  sourceLabel?: string | null
}

interface ScheduleTableProps {
  maisId: string
  locale: string
  type?: 'subject'
  semester?: string
  translations?: ScheduleTranslations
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

// Inline color styles — Tailwind config uses flat colors without shade scales
const typeColors: Record<string, { bg: string; border: string; text: string; legend: string }> = {
  P:  { bg: '#EFF6FF', border: '#93C5FD', text: '#1E3A5F', legend: '#60A5FA' },
  CL: { bg: '#DCFCE7', border: '#4ADE80', text: '#14532D', legend: '#22C55E' },
  CN: { bg: '#F0FDF4', border: '#BBF7D0', text: '#166534', legend: '#86EFAC' },
  S:  { bg: '#FEF2F2', border: '#FCA5A5', text: '#7F1D1D', legend: '#F87171' },
  PP: { bg: '#FFFBEB', border: '#FCD34D', text: '#78350F', legend: '#FBBF24' },
}

function getTypeStyles(type: string): { cellStyle: React.CSSProperties; legendBg: string } {
  const c = typeColors[type]
  if (!c) return { cellStyle: {}, legendBg: '' }
  return {
    cellStyle: { backgroundColor: c.bg, borderColor: c.border, color: c.text },
    legendBg: c.legend,
  }
}

/** Split entries into non-overlapping rows */
function splitIntoRows(entries: ScheduleEntry[]): ScheduleEntry[][] {
  const sorted = [...entries].sort((a, b) => a.startSlot - b.startSlot)
  const rows: ScheduleEntry[][] = []

  for (const entry of sorted) {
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

export function ScheduleTable({ maisId, locale, type, semester, translations: t = {} }: ScheduleTableProps) {
  const [data, setData] = useState<ScheduleData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const typeLabels: Record<string, string> = {
    P: t.typeLecture || 'Prednáška',
    CL: t.typeLab || 'Laboratórne cvičenie',
    CN: t.typeNumerical || 'Numerické cvičenie',
    S: t.typeSeminar || 'Seminár',
    PP: t.typeProject || 'Projektová práca',
  }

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
      .catch(() => setError(t.loadError || 'Nepodarilo sa načítať rozvrh'))
      .finally(() => setLoading(false))
  }, [maisId, type, semester, t.loadError])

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
        {error || t.notAvailable || 'Rozvrh nie je k dispozícii'}
      </p>
    )
  }

  // Filter to only days that have entries
  const activeDays = data.days.filter((d) => d.entries.length > 0)

  if (activeDays.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        {t.noClasses || 'Žiadne hodiny v rozvrhu'}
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
    <figure className="space-y-4">
      <div className="overflow-x-auto -mx-4 px-4">
        <table className="w-full border-collapse text-xs min-w-[600px]">
          <thead>
            <tr>
              <th className="py-2 px-3 text-left font-semibold text-foreground bg-muted border border-border w-24">
                {t.dayLabel || 'Deň'}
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
                typeLabels={typeLabels}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend — only show types present in the schedule */}
      <figcaption className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        {(() => {
          const usedTypes = new Set<string>()
          for (const day of activeDays) {
            for (const entry of day.entries) {
              if (entry.type) usedTypes.add(entry.type)
            }
          }
          return [...usedTypes].sort().map((typeKey) => {
            const { legendBg } = getTypeStyles(typeKey)
            const label = typeLabels[typeKey] || typeKey
            return (
              <span key={typeKey} className="flex items-center gap-1.5">
                <span
                  className="inline-block w-3 h-3 rounded-sm"
                  style={{ backgroundColor: legendBg }}
                />
                {label}
              </span>
            )
          })
        })()}
      </figcaption>

      <p className="text-xs text-muted-foreground">
        {t.sourceLabel || 'Zdroj'}:{' '}
        <a
          href="https://maisportal.tuke.sk/portal/rozvrhy.mais"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          MAIS Portal TUKE
        </a>
      </p>
    </figure>
  )
}

function ScheduleDayRows({
  day,
  minSlot,
  maxSlot,
  locale,
  typeLabels,
}: {
  day: { name: string; entries: ScheduleEntry[] }
  minSlot: number
  maxSlot: number
  locale: string
  typeLabels: Record<string, string>
}) {
  const totalCols = maxSlot - minSlot
  const dayLabel = locale === 'sk' ? day.name : dayTranslations[day.name] || day.name

  // Split overlapping entries into non-overlapping rows
  const entryRows = splitIntoRows(day.entries)

  return (
    <>
      {entryRows.map((rowEntries, rowIdx) => {
        const cells = buildRowCells(rowEntries, minSlot, totalCols, typeLabels)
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
  typeLabels: Record<string, string>,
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

    const { cellStyle } = getTypeStyles(entry.type)
    const typeLabel = typeLabels[entry.type] || entry.type

    cells.push(
      <td
        key={`entry-${entry.startSlot}`}
        colSpan={span}
        className="border border-border p-1.5 align-top"
        style={cellStyle}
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
