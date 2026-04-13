'use client'

import React, { useCallback } from 'react'
import type { Event } from '@/payload-types'

interface Props {
  event: Event
  label: string
}

export const EventIcsButton: React.FC<Props> = ({ event, label }) => {
  const download = useCallback(() => {
    const startDateStr = event.startDate.includes('T') ? event.startDate.split('T')[0] : event.startDate
    const endDateStr = event.endDate ? (event.endDate.includes('T') ? event.endDate.split('T')[0] : event.endDate) : null
    const start = startDateStr.replace(/-/g, '')
    let dtStart = start
    let dtEnd = start

    if (!event.allDay && event.startTime) {
      const [sh, sm] = event.startTime.split(':')
      dtStart = `${start}T${sh.padStart(2, '0')}${(sm || '00').padStart(2, '0')}00`
      if (event.endTime) {
        const [eh, em] = event.endTime.split(':')
        dtEnd = `${start}T${eh.padStart(2, '0')}${(em || '00').padStart(2, '0')}00`
      } else {
        dtEnd = dtStart
      }
    } else if (endDateStr) {
      // All-day multi-day: end date is exclusive in ICS
      const end = new Date(endDateStr + 'T00:00:00')
      end.setDate(end.getDate() + 1)
      dtEnd = end.toISOString().slice(0, 10).replace(/-/g, '')
    } else {
      // Single all-day: end = start + 1
      const end = new Date(startDateStr + 'T00:00:00')
      end.setDate(end.getDate() + 1)
      dtEnd = end.toISOString().slice(0, 10).replace(/-/g, '')
    }

    const isAllDay = event.allDay || !event.startTime
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//KEMT//Event//SK',
      'BEGIN:VEVENT',
      isAllDay ? `DTSTART;VALUE=DATE:${dtStart}` : `DTSTART:${dtStart}`,
      isAllDay ? `DTEND;VALUE=DATE:${dtEnd}` : `DTEND:${dtEnd}`,
      `SUMMARY:${event.title}`,
      `UID:event-${event.id}@kemt`,
      'END:VEVENT',
      'END:VCALENDAR',
    ]

    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `event-${event.id}-${event.slug || 'event'}.ics`
    a.click()
    URL.revokeObjectURL(url)
  }, [event])

  return (
    <button
      type="button"
      onClick={download}
      className="text-sm font-medium text-foreground underline hover:text-primary transition-colors shrink-0"
    >
      {label}
    </button>
  )
}
