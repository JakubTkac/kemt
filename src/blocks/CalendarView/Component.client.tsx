'use client'

import React, { useState, useMemo, useCallback } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Calendar, Event } from '@/payload-types'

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

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function parseDate(d: string) {
  return new Date(d + 'T00:00:00')
}

interface CalendarTranslations {
  today: string
  selectCalendars: string
  fullscreen: string
  eventSingular: string
  eventPlural: string
  dayNames: string[]
  monthNames: string[]
}

interface Props {
  calendars: Calendar[]
  events: Event[]
  selectedCalendarIds: number[]
  showSelector: boolean
  showFullscreenButton: boolean
  translations: CalendarTranslations
  locale?: string
}

export const CalendarViewClient: React.FC<Props> = ({
  calendars,
  events,
  selectedCalendarIds,
  showSelector,
  showFullscreenButton,
  translations: t,
  locale,
}) => {
  const [currentDate, setCurrentDate] = useState(() => new Date())
  const [activeCalendarIds, setActiveCalendarIds] = useState<Set<number>>(
    () => new Set(selectedCalendarIds.length > 0 ? selectedCalendarIds : calendars.map((c) => c.id)),
  )
  const [popup, setPopup] = useState<{ date: Date; events: Event[] } | null>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const goToday = useCallback(() => setCurrentDate(new Date()), [])
  const goPrev = useCallback(() => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1)), [])
  const goNext = useCallback(() => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1)), [])

  const toggleCalendar = useCallback((id: number) => {
    setActiveCalendarIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  // Filter events by active calendars
  const filteredEvents = useMemo(
    () =>
      events.filter((e) => {
        const calId = typeof e.calendar === 'number' ? e.calendar : e.calendar?.id
        return calId && activeCalendarIds.has(calId)
      }),
    [events, activeCalendarIds],
  )

  // Build calendar grid (6 weeks × 7 days)
  const weeks = useMemo(() => {
    const firstDay = new Date(year, month, 1)
    const startDay = firstDay.getDay() // 0 = Sunday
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

  // Get events for a specific date
  const getEventsForDate = useCallback(
    (date: Date) => {
      return filteredEvents.filter((event) => {
        const start = parseDate(event.startDate)
        const end = event.endDate ? parseDate(event.endDate) : start
        return date >= start && date <= end
      })
    },
    [filteredEvents],
  )

  const today = new Date()
  const eventsPath = locale === 'en' ? 'events' : 'udalosti'
  const MAX_VISIBLE = 2

  return (
    <div className="container mx-auto px-4">
      {/* Calendar selector */}
      {showSelector && calendars.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-muted-foreground mb-2">{t.selectCalendars}</p>
          <div className="flex flex-wrap gap-2">
            {calendars.map((cal) => (
              <button
                key={cal.id}
                type="button"
                onClick={() => toggleCalendar(cal.id)}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-sm transition-colors ${
                  activeCalendarIds.has(cal.id)
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-transparent text-foreground hover:bg-secondary'
                }`}
              >
                {cal.title}
                {activeCalendarIds.has(cal.id) && <X className="w-3 h-3" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {showFullscreenButton && (
        <button type="button" className="mb-4 rounded bg-dark px-5 py-2.5 text-sm font-medium text-white hover:bg-dark-deep transition-colors">
          {t.fullscreen}
        </button>
      )}

      {/* Month header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">
          {t.monthNames[month]} {year}
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToday}
            className="rounded bg-dark px-4 py-2 text-sm font-medium text-white hover:bg-dark-deep transition-colors"
          >
            {t.today}
          </button>
          <div className="flex rounded bg-dark">
            <button
              type="button"
              onClick={goPrev}
              className="flex h-9 w-9 items-center justify-center text-white hover:bg-dark-deep transition-colors rounded-l"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="flex h-9 w-9 items-center justify-center text-white hover:bg-dark-deep transition-colors rounded-r"
              aria-label="Next month"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Calendar grid */}
      <div className="border border-border overflow-hidden">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-border">
          {t.dayNames.map((day, i) => (
            <div key={i} className="px-1 py-2 text-center text-xs font-semibold text-foreground md:text-sm">
              {day}
            </div>
          ))}
        </div>

        {/* Weeks */}
        {weeks.map((week, wi) => (
          <div key={wi} className="grid grid-cols-7 border-b border-border last:border-b-0">
            {week.map((date, di) => {
              const isCurrentMonth = date.getMonth() === month
              const isToday = isSameDay(date, today)
              const dayEvents = getEventsForDate(date)
              const visibleEvents = dayEvents.slice(0, MAX_VISIBLE)
              const hiddenCount = dayEvents.length - MAX_VISIBLE

              return (
                <div
                  key={di}
                  className={`relative min-h-[60px] border-r border-border last:border-r-0 p-1 md:min-h-[90px] md:p-2 ${
                    isCurrentMonth ? '' : 'bg-secondary/30'
                  } ${isToday ? 'bg-primary/5' : ''}`}
                >
                  {/* Day number */}
                  <div
                    className={`text-right text-xs md:text-sm ${
                      isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'
                    } ${isToday ? 'font-bold text-primary' : ''}`}
                  >
                    {date.getDate()}.
                  </div>

                  {/* Events — desktop: bars/dots, mobile: count */}
                  <div className="hidden md:block mt-1 space-y-0.5">
                    {visibleEvents.map((event, ei) => {
                      const color = getEventColor(event)
                      const start = parseDate(event.startDate)
                      const end = event.endDate ? parseDate(event.endDate) : start
                      const isMultiDay = end.getTime() > start.getTime()
                      const slug = typeof event.slug === 'string' ? event.slug : ''

                      if (isMultiDay) {
                        return (
                          <Link
                            key={ei}
                            href={`/archive/${eventsPath}/${slug}`}
                            className="block truncate rounded-sm px-1 py-0.5 text-[10px] font-medium text-white no-underline hover:opacity-80"
                            style={{ backgroundColor: color }}
                          >
                            {event.title}
                          </Link>
                        )
                      }

                      // Single-day event
                      return (
                        <Link
                          key={ei}
                          href={`/archive/${eventsPath}/${slug}`}
                          className="flex items-center gap-1 truncate text-[10px] text-foreground no-underline hover:underline"
                        >
                          <span className="inline-block h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: color }} />
                          {!event.allDay && event.startTime && (
                            <span className="font-medium">{event.startTime}</span>
                          )}
                          <span className="truncate">{event.title}</span>
                        </Link>
                      )
                    })}
                    {hiddenCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setPopup({ date, events: dayEvents })}
                        className="text-[10px] text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        {hiddenCount} {hiddenCount === 1 ? t.eventSingular : t.eventPlural}
                      </button>
                    )}
                  </div>

                  {/* Mobile: just show count */}
                  {dayEvents.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setPopup({ date, events: dayEvents })}
                      className="md:hidden mt-0.5 text-[9px] text-muted-foreground leading-tight"
                    >
                      {dayEvents.length} {dayEvents.length === 1 ? t.eventSingular : t.eventPlural.slice(0, 4)}.
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>

      {/* Popup for day events */}
      {popup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={() => setPopup(null)}>
          <div
            className="bg-surface border border-border rounded-lg shadow-lg p-4 max-w-sm w-[90%]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold">
                {popup.date.getDate()}. {t.monthNames[popup.date.getMonth()]} {popup.date.getFullYear()}
              </h3>
              <button type="button" onClick={() => setPopup(null)} className="text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1.5">
              {popup.events.map((event, i) => {
                const color = getEventColor(event)
                const slug = typeof event.slug === 'string' ? event.slug : ''
                return (
                  <Link
                    key={i}
                    href={`/archive/${eventsPath}/${slug}`}
                    className="flex items-center gap-2 rounded px-2 py-1.5 text-sm no-underline hover:bg-secondary transition-colors"
                    onClick={() => setPopup(null)}
                  >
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
