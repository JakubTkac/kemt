'use client'

import React, { useState, useMemo, useCallback } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Event } from '@/payload-types'

const COLOR_MAP: Record<string, string> = {
  primary: '#E4A800',
  dark: '#333333',
  lightGray: '#D1D5DB',
  red: '#EF4444',
  blue: '#3B82F6',
  green: '#22C55E',
  purple: '#8B5CF6',
  pink: '#F9A8D4',
}

function getEventColor(event: Event): string {
  if (event.color === 'custom' && event.customColor) return event.customColor
  return COLOR_MAP[event.color || 'primary'] || COLOR_MAP.primary
}

function parseDate(d: string) {
  return new Date(d + 'T00:00:00')
}

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

interface Props {
  events: Event[]
  dayNames: string[]
  monthNames: string[]
  todayLabel: string
  eventSingular: string
  eventPlural: string
  locale?: string
}

export const MiniCalendar: React.FC<Props> = ({
  events,
  dayNames,
  monthNames,
  todayLabel,
  eventSingular,
  eventPlural,
  locale,
}) => {
  const [currentDate, setCurrentDate] = useState(() => new Date())
  const [popup, setPopup] = useState<{ date: Date; events: Event[] } | null>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const today = new Date()
  const eventsPath = locale === 'en' ? 'events' : 'udalosti'

  const goToday = useCallback(() => setCurrentDate(new Date()), [])
  const goPrev = useCallback(() => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1)), [])
  const goNext = useCallback(() => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1)), [])

  const weeks = useMemo(() => {
    const firstDay = new Date(year, month, 1)
    const startDay = firstDay.getDay()
    const startDate = new Date(year, month, 1 - startDay)
    const result: Date[][] = []
    for (let w = 0; w < 6; w++) {
      const week: Date[] = []
      for (let d = 0; d < 7; d++) {
        const date = new Date(startDate)
        date.setDate(startDate.getDate() + w * 7 + d)
        week.push(date)
      }
      result.push(week)
    }
    return result
  }, [year, month])

  const getEventsForDate = useCallback(
    (date: Date) =>
      events.filter((event) => {
        const start = parseDate(event.startDate)
        const end = event.endDate ? parseDate(event.endDate) : start
        return date >= start && date <= end
      }),
    [events],
  )

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold">
          {monthNames[month]} {year}
        </h3>
        <div className="flex items-center gap-1">
          <button type="button" onClick={goToday} className="rounded bg-dark px-3 py-1 text-xs font-medium text-white">
            {todayLabel}
          </button>
          <div className="flex rounded bg-dark">
            <button type="button" onClick={goPrev} className="flex h-7 w-7 items-center justify-center text-white rounded-l" aria-label="Previous">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button type="button" onClick={goNext} className="flex h-7 w-7 items-center justify-center text-white rounded-r" aria-label="Next">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <table className="w-full border-collapse border border-border text-xs">
        <thead>
          <tr>
            {dayNames.map((d, i) => (
              <th key={i} className="border border-border px-1 py-1.5 text-center font-semibold">
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, wi) => (
            <tr key={wi}>
              {week.map((date, di) => {
                const isCurrentMonth = date.getMonth() === month
                const isToday = isSameDay(date, today)
                const dayEvents = getEventsForDate(date)
                return (
                  <td
                    key={di}
                    className={`border border-border px-1 py-1 text-center align-top ${
                      isCurrentMonth ? '' : 'text-muted-foreground'
                    } ${isToday ? 'bg-primary/10 font-bold' : ''}`}
                  >
                    <div className={isToday ? 'text-primary' : ''}>{date.getDate()}.</div>
                    {dayEvents.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setPopup({ date, events: dayEvents })}
                        className="text-[9px] text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        {dayEvents.length} {dayEvents.length === 1 ? eventSingular : eventPlural.slice(0, 4)}.
                      </button>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Popup */}
      {popup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={() => setPopup(null)}>
          <div className="bg-surface border border-border rounded-lg shadow-lg p-4 max-w-sm w-[90%]" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold">
                {popup.date.getDate()}. {monthNames[popup.date.getMonth()]} {popup.date.getFullYear()}
              </h4>
              <button type="button" onClick={() => setPopup(null)}><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-1.5">
              {popup.events.map((event, i) => {
                const color = getEventColor(event)
                const slug = typeof event.slug === 'string' ? event.slug : ''
                return (
                  <Link key={i} href={`/archive/${eventsPath}/${slug}`} className="flex items-center gap-2 rounded px-2 py-1.5 text-sm no-underline hover:bg-secondary" onClick={() => setPopup(null)}>
                    <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                    <span className="truncate">{event.title}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
