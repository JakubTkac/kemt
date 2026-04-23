'use client'

import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Calendar, Event } from '@/payload-types'
import { getEventColor, getEventTextColor } from './colors'
import { useUiTranslations } from '@/providers/UiTranslationContext'

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function parseDate(d: string) {
  const dateStr = d.includes('T') ? d.split('T')[0] : d
  return new Date(dateStr + 'T00:00:00')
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

interface WeekEvent {
  event: Event
  startCol: number // 0-6
  span: number // how many columns it spans this week
  isMultiDay: boolean
  showTitle: boolean // show title (true if this is the start or continuation at week start)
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
  const ui = useUiTranslations()
  const [currentDate, setCurrentDate] = useState(() => new Date())
  const [activeCalendarIds, setActiveCalendarIds] = useState<Set<number>>(
    () =>
      new Set(selectedCalendarIds.length > 0 ? selectedCalendarIds : calendars.map((c) => c.id)),
  )
  const [popup, setPopup] = useState<{ date: Date; events: Event[]; cellRef: DOMRect } | null>(null)
  const popupRef = useRef<HTMLDivElement>(null)
  const calendarRef = useRef<HTMLDivElement>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const goToday = useCallback(() => setCurrentDate(new Date()), [])
  const goPrev = useCallback(
    () => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1)),
    [],
  )
  const goNext = useCallback(
    () => setCurrentDate((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1)),
    [],
  )

  const toggleCalendar = useCallback((id: number) => {
    setActiveCalendarIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  useEffect(() => {
    if (!popup) return
    const handler = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) setPopup(null)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [popup])

  const filteredEvents = useMemo(
    () =>
      events.filter((e) => {
        const calId = typeof e.calendar === 'number' ? e.calendar : e.calendar?.id
        return calId && activeCalendarIds.has(calId)
      }),
    [events, activeCalendarIds],
  )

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

  const weekEventRows = useMemo(() => {
    return weeks.map((week) => {
      const weekStart = week[0]
      const weekEnd = week[6]

      const multiDay: WeekEvent[] = []
      const singleDay: Map<number, Event[]> = new Map()

      for (const event of filteredEvents) {
        const start = parseDate(event.startDate)
        const end = event.endDate ? parseDate(event.endDate) : start
        const isMulti = end.getTime() > start.getTime()

        if (start > weekEnd || end < weekStart) continue

        if (isMulti) {
          const clampedStart = start < weekStart ? weekStart : start
          const clampedEnd = end > weekEnd ? weekEnd : end
          const startCol = clampedStart.getDay()
          const endCol = clampedEnd.getDay()
          const span = endCol - startCol + 1

          multiDay.push({
            event,
            startCol,
            span,
            isMultiDay: true,
            showTitle: true,
          })
        } else {
          const dayIdx = start.getDay()
          if (!singleDay.has(dayIdx)) singleDay.set(dayIdx, [])
          singleDay.get(dayIdx)!.push(event)
        }
      }

      return { multiDay, singleDay }
    })
  }, [weeks, filteredEvents])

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
  const MAX_VISIBLE_MULTI = 2
  const MAX_VISIBLE_SINGLE = 2

  const handleDayClick = useCallback(
    (date: Date, cellElement: HTMLElement) => {
      const dayEvents = getEventsForDate(date)
      if (dayEvents.length === 0) return
      const rect = cellElement.getBoundingClientRect()
      setPopup({ date, events: dayEvents, cellRef: rect })
    },
    [getEventsForDate],
  )

  return (
    <div className="relative" ref={calendarRef}>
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
        <button
          type="button"
          className="mb-4 rounded bg-dark px-5 py-2.5 text-sm font-medium text-white hover:bg-dark-deep transition-colors"
        >
          {t.fullscreen}
        </button>
      )}

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="min-w-0 text-xl font-bold sm:text-2xl">
          {t.monthNames[month]} {year}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={goToday}
            className="rounded bg-dark px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-dark-deep sm:px-4 sm:py-2"
          >
            {t.today}
          </button>
          <div className="flex rounded bg-dark">
            <button
              type="button"
              onClick={goPrev}
              className="flex h-9 w-9 items-center justify-center rounded-l text-white transition-colors hover:bg-dark-deep"
              aria-label={ui.previousMonthAriaLabel || 'Previous month'}
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="flex h-9 w-9 items-center justify-center rounded-r text-white transition-colors hover:bg-dark-deep"
              aria-label={ui.nextMonthAriaLabel || 'Next month'}
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="border border-border overflow-hidden">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-border">
          {t.dayNames.map((day, i) => (
            <div
              key={i}
              className="px-1 py-2 text-center text-xs font-semibold text-foreground md:text-sm"
            >
              {day}
            </div>
          ))}
        </div>

        {weeks.map((week, wi) => {
          const { multiDay, singleDay } = weekEventRows[wi]
          const visibleMulti = multiDay.slice(0, MAX_VISIBLE_MULTI)

          return (
            <div key={wi} className="border-b border-border last:border-b-0">
              <div className="grid grid-cols-7">
                {week.map((date, di) => {
                  const isCurrentMonth = date.getMonth() === month
                  const isToday = isSameDay(date, today)
                  return (
                    <div
                      key={di}
                      aria-current={isToday ? 'date' : undefined}
                      className={`border-r border-border last:border-r-0 px-1 pt-1 md:px-2 md:pt-1.5 text-right text-xs md:text-sm ${
                        isCurrentMonth ? 'text-foreground' : 'text-muted-foreground bg-secondary/30'
                      } ${isToday ? 'font-bold text-primary' : ''}`}
                    >
                      {date.getDate()}.
                    </div>
                  )
                })}
              </div>

              <div
                className="hidden md:block relative"
                style={{
                  minHeight: visibleMulti.length > 0 ? `${visibleMulti.length * 26 + 2}px` : '0',
                }}
              >
                {visibleMulti.map((we, row) => {
                  const color = getEventColor(we.event)
                  const textColor = getEventTextColor(color)
                  const slug = typeof we.event.slug === 'string' ? we.event.slug : ''
                  const leftPct = (we.startCol / 7) * 100
                  const widthPct = (we.span / 7) * 100
                  return (
                    <Link
                      key={`${we.event.id}-${wi}-${row}`}
                      href={`/archive/${eventsPath}/${slug}`}
                      className="absolute block truncate rounded-sm px-2 py-0.5 text-xs font-medium leading-tight no-underline hover:opacity-80 lg:text-sm"
                      style={{
                        backgroundColor: color,
                        color: textColor,
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                        top: `${row * 26}px`,
                        height: '24px',
                      }}
                    >
                      {we.showTitle ? we.event.title : ''}
                    </Link>
                  )
                })}
              </div>

              <div className="hidden md:grid grid-cols-7">
                {week.map((date, di) => {
                  const dayKey = di
                  const singles = singleDay.get(dayKey) || []
                  const allDayEvents = getEventsForDate(date)
                  const totalCount = allDayEvents.length
                  const shownMulti = Math.min(
                    multiDay.filter((m) => di >= m.startCol && di < m.startCol + m.span).length,
                    MAX_VISIBLE_MULTI,
                  )
                  const remainingSlots = MAX_VISIBLE_SINGLE
                  const visibleSingles = singles.slice(0, remainingSlots)
                  const hiddenCount = totalCount - shownMulti - visibleSingles.length

                  return (
                    <div
                      key={di}
                      className="border-r border-border last:border-r-0 px-1 pb-1 md:px-2 md:pb-2 min-h-[30px]"
                    >
                      {visibleSingles.map((event, ei) => {
                        const color = getEventColor(event)
                        const slug = typeof event.slug === 'string' ? event.slug : ''
                        return (
                          <Link
                            key={ei}
                            href={`/archive/${eventsPath}/${slug}`}
                            className="flex min-h-7 items-center gap-1 truncate rounded-sm py-1 text-[11px] text-foreground no-underline hover:underline lg:text-xs"
                          >
                            <span
                              className="inline-block h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: color }}
                            />
                            {!event.allDay && event.startTime && (
                              <span className="font-semibold">{event.startTime}</span>
                            )}
                            <span className="truncate">{event.title}</span>
                          </Link>
                        )
                      })}
                      {hiddenCount > 0 && (
                        <button
                          type="button"
                          onClick={(e) => handleDayClick(date, e.currentTarget.parentElement!)}
                          className="text-[11px] lg:text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                          {hiddenCount} {hiddenCount === 1 ? t.eventSingular : t.eventPlural}
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="md:hidden grid grid-cols-7">
                {week.map((date, di) => {
                  const dayEvents = getEventsForDate(date)
                  return (
                    <div
                      key={di}
                      className="border-r border-border last:border-r-0 px-1 pb-1 min-h-[20px]"
                    >
                      {dayEvents.length > 0 && (
                        <button
                          type="button"
                          onClick={(e) => handleDayClick(date, e.currentTarget.parentElement!)}
                          className="text-[9px] text-muted-foreground leading-tight"
                        >
                          {dayEvents.length}{' '}
                          {dayEvents.length === 1 ? t.eventSingular : t.eventPlural.slice(0, 5)}
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {popup &&
        (() => {
          const calendarWidth = calendarRef.current?.offsetWidth || 400
          const calendarLeft = calendarRef.current?.getBoundingClientRect().left || 0
          const popupWidth = Math.min(288, calendarWidth - 8) // 8px breathing room
          const rawLeft = popup.cellRef.left - calendarLeft
          const maxLeft = Math.max(0, calendarWidth - popupWidth)
          const clampedLeft = Math.max(0, Math.min(rawLeft, maxLeft))
          return (
            <div
              ref={popupRef}
              className="absolute z-50 rounded-lg border border-border bg-surface p-3 shadow-xl"
              style={{
                left: clampedLeft,
                top:
                  popup.cellRef.bottom -
                  (calendarRef.current?.getBoundingClientRect().top || 0) +
                  4,
                width: popupWidth,
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold">
                  {popup.date.getDate()}. {t.monthNames[popup.date.getMonth()]}{' '}
                  {popup.date.getFullYear()}
                </h3>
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
          )
        })()}
    </div>
  )
}
