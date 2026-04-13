import React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import type { CalendarViewBlock, Calendar } from '@/payload-types'
import { CalendarViewClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { EventTranslation } from '@/payload-types'
import type { Locale } from '@/i18n/config'

export const CalendarViewBlockComponent: React.FC<CalendarViewBlock & { locale?: Locale }> = async ({
  calendars: calendarRefs,
  showSelector,
  showFullscreenButton,
  locale,
}) => {
  const payload = await getPayload({ config: configPromise })
  const currentLocale = locale || ('sk' as Locale)

  // Get calendar IDs to filter by
  const calendarIds = calendarRefs
    ? (calendarRefs as (number | Calendar)[]).map((c) => (typeof c === 'number' ? c : c.id))
    : []

  // Fetch all available calendars (for the selector)
  const allCalendars = await payload.find({
    collection: 'calendars',
    limit: 0,
    pagination: false,
    locale: currentLocale,
  })

  // Fetch events — if specific calendars selected, filter by them
  const events = await payload.find({
    collection: 'events',
    where: {
      _status: { equals: 'published' },
      ...(calendarIds.length > 0 ? { calendar: { in: calendarIds } } : {}),
    },
    limit: 0,
    pagination: false,
    locale: currentLocale,
    depth: 1,
  })

  // Get translations
  const t = (await getCachedGlobal('event-translations', 0, currentLocale)()) as EventTranslation

  // If specific calendars selected in block, only show those in filter
  const visibleCalendars = calendarIds.length > 0
    ? allCalendars.docs.filter((c) => calendarIds.includes(c.id))
    : allCalendars.docs

  return (
    <CalendarViewClient
      calendars={visibleCalendars}
      events={events.docs}
      selectedCalendarIds={calendarIds}
      showSelector={showSelector ?? true}
      showFullscreenButton={showFullscreenButton ?? false}
      translations={{
        today: t.todayButton || 'Dnes',
        selectCalendars: t.selectCalendars || 'Vyberte kalendáre',
        fullscreen: t.fullscreenButton || 'Kalendár na celú obrazovku',
        eventSingular: t.eventSingular || 'udalosť',
        eventPlural: t.eventPlural || 'udalosti',
        dayNames: (t.dayNames || 'ne,po,ut,st,št,pi,so').split(','),
        monthNames: (t.monthNames || 'január,február,marec,apríl,máj,jún,júl,august,september,október,november,december').split(','),
      }}
      locale={locale}
    />
  )
}
