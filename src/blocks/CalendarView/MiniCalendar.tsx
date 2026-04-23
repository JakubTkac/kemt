'use client'

import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Event } from '@/payload-types'
import { getEventColor } from './colors'
import { useUiTranslations } from '@/providers/UiTranslationContext'

function parseDate(d: string) {
  const dateStr = d.includes('T') ? d.split('T')[0] : d
  return new Date(dateStr + 'T00:00:00')
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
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
  const ui = useUiTranslations()
  const [currentDate, setCurrentDate] = useState(() => new Date())
  const [popup, setPopup] = useState<{ date: Date; events: Event[] } | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const popupRef = useRef<HTMLDivElement>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const today = new Date()
  const eventsPath = locale === 'en' ? 'events' : 'udalosti'

  const goToday = useCallback(() => setCurrentDate(new Date()), [])
  const goPrev = useCallback(
    () => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1)),
    [],
  )
  const goNext = useCallback(
    () => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1)),
    [],
  )

  useEffect(() => {
    if (!popup) return
    const handler = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) setPopup(null)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [popup])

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
    <div className="relative" ref={containerRef}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold">
          {monthNames[month]} {year}
        </h3>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={goToday}
            className="rounded bg-dark px-3 py-1 text-xs font-medium text-white"
          >
            {todayLabel}
          </button>
          <div className="flex rounded bg-dark">
            <button
              type="button"
              onClick={goPrev}
              className="flex h-7 w-7 items-center justify-center text-white rounded-l"
              aria-label={ui.previousMonthAriaLabel || ui.previousAriaLabel || 'Previous'}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="flex h-7 w-7 items-center justify-center text-white rounded-r"
              aria-label={ui.nextMonthAriaLabel || ui.nextAriaLabel || 'Next'}
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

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
                    aria-current={isToday ? 'date' : undefined}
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
                        {dayEvents.length}{' '}
                        {dayEvents.length === 1 ? eventSingular : eventPlural.slice(0, 5)}
                      </button>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>

      {popup && (
        <div
          ref={popupRef}
          className="absolute z-50 bg-surface border border-border rounded-lg shadow-xl p-3 w-64 left-0 right-0 mx-auto"
          style={{ top: '100%', marginTop: '4px' }}
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-semibold">
              {popup.date.getDate()}. {monthNames[popup.date.getMonth()]} {popup.date.getFullYear()}
            </h4>
            <button
              type="button"
              onClick={() => setPopup(null)}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-1">
            {popup.events.map((event, i) => {
              const color = getEventColor(event)
              const slug = typeof event.slug === 'string' ? event.slug : ''
              const start = parseDate(event.startDate)
              const end = event.endDate ? parseDate(event.endDate) : start
              const isMulti = end.getTime() > start.getTime()

              if (isMulti) {
                return (
                  <Link
                    key={i}
                    href={`/archive/${eventsPath}/${slug}`}
                    className="block truncate rounded-sm px-2 py-1 text-xs font-medium text-white no-underline hover:opacity-80"
                    style={{ backgroundColor: color }}
                    onClick={() => setPopup(null)}
                  >
                    {event.title}
                  </Link>
                )
              }

              return (
                <Link
                  key={i}
                  href={`/archive/${eventsPath}/${slug}`}
                  className="flex items-center gap-2 rounded px-2 py-1 text-xs no-underline hover:bg-secondary transition-colors"
                  onClick={() => setPopup(null)}
                >
                  <span
                    className="inline-block h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  <span className="truncate">{event.title}</span>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
