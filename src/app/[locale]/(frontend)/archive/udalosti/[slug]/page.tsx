import type { Metadata } from 'next'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import { notFound } from 'next/navigation'
import { type Locale, locales, defaultLocale } from '@/i18n/config'
import { generateMeta } from '@/utilities/generateMeta'
import { getServerSideURL } from '@/utilities/getURL'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { EventTranslation, Event, Calendar } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import RichText from '@/components/RichText'
import { MiniCalendar } from '@/blocks/CalendarView/MiniCalendar'
import { ContactReferenceCard } from '@/blocks/ContactReference/Component'
import { EventIcsButton } from './IcsButton'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const params: { locale: string; slug: string }[] = []

  for (const locale of locales) {
    const events = await payload.find({
      collection: 'events',
      draft: false,
      limit: 1000,
      locale,
      pagination: false,
      select: { slug: true },
    })
    for (const doc of events.docs) {
      if (doc.slug) params.push({ locale, slug: doc.slug })
    }
  }
  return params
}

type Args = { params: Promise<{ slug: string; locale?: Locale }> }

export default async function EventDetailPage({ params: paramsPromise }: Args) {
  const { slug, locale = defaultLocale } = await paramsPromise
  const event = await queryEventBySlug({ slug, locale })
  if (!event) notFound()

  const t = (await getCachedGlobal('event-translations', 0, locale as Locale)()) as EventTranslation
  const payload = await getPayload({ config: configPromise })

  // Fetch all events from the same calendar for the mini calendar
  const calendarId = typeof event.calendar === 'number' ? event.calendar : (event.calendar as Calendar)?.id
  let calendarEvents: Event[] = []
  if (calendarId) {
    const result = await payload.find({
      collection: 'events',
      where: { calendar: { equals: calendarId }, _status: { equals: 'published' } },
      limit: 0,
      pagination: false,
      locale,
      depth: 0,
    })
    calendarEvents = result.docs
  }

  const startDate = event.startDate
  const endDate = event.endDate
  const formatDate = (d: string) => {
    const date = new Date(d + 'T00:00:00')
    return `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()}`
  }

  const breadcrumbs = [
    { label: t.breadcrumb || 'Udalosti', href: `/archive/${locale === 'en' ? 'events' : 'udalosti'}` },
    { label: event.title, href: null },
  ]

  const dayNames = (t.dayNames || 'ne,po,ut,st,št,pi,so').split(',')
  const monthNames = (t.monthNames || 'január,február,marec,apríl,máj,jún,júl,august,september,október,november,december').split(',')

  // Related contacts
  const relatedContacts = event.relatedContacts as { id: number; firstName?: string; lastName?: string; titlesBeforeName?: string; titlesAfterName?: string; subtitle?: string; email?: string; phone?: string; photo?: unknown; slug?: string }[] | undefined

  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8 lg:gap-12">
        {/* Left — Mini Calendar */}
        <aside className="py-6">
          <MiniCalendar
            events={calendarEvents}
            dayNames={dayNames}
            monthNames={monthNames}
            todayLabel={t.todayButton || 'Dnes'}
            eventSingular={t.eventSingular || 'udalosť'}
            eventPlural={t.eventPlural || 'udalosti'}
            locale={locale}
          />

          {/* Notifications placeholder */}
          <div className="mt-8">
            <h4 className="text-base font-bold mb-1">{t.notificationsHeading || 'Notifikácie'}</h4>
            <p className="text-sm text-muted-foreground mb-3">
              {t.notificationsDescription || 'Prihláste sa na odber udalosti a dostávajte upozornenia o zmenách.'}
            </p>
            <input
              type="email"
              placeholder={t.emailPlaceholder || 'Zadajte e-mail'}
              className="w-full border border-border px-3 py-2 text-sm mb-2"
              disabled
            />
            <button type="button" className="border border-foreground px-4 py-2 text-sm font-medium" disabled>
              {t.subscribeButton || 'Odoberať udalosť'}
            </button>
          </div>
        </aside>

        {/* Right — Event Detail */}
        <div className="py-6">
          <Breadcrumbs items={breadcrumbs} locale={locale} />

          <h1 className="text-3xl font-bold mt-4 mb-6 md:text-4xl">{event.title}</h1>

          <hr className="border-border mb-6" />

          {/* Published date */}
          {event.publishedAt && (
            <div className="flex justify-end mb-4">
              <span className="text-sm text-primary font-medium">
                📅 {formatDate(event.publishedAt.split('T')[0])}
              </span>
            </div>
          )}

          {/* Date & Time + ICS */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
            <div className="flex gap-8">
              <div>
                <div className="text-sm text-muted-foreground">{t.dateLabel || 'Dátum'}</div>
                <div className="font-bold">
                  {formatDate(startDate)}
                  {endDate && ` - ${formatDate(endDate)}`}
                </div>
              </div>
              {!event.allDay && event.startTime && (
                <div>
                  <div className="text-sm text-muted-foreground">{t.timeLabel || 'Čas'}</div>
                  <div className="font-bold">
                    {event.startTime}
                    {event.endTime && ` - ${event.endTime}`}
                  </div>
                </div>
              )}
            </div>
            <EventIcsButton event={event} label={t.addToCalendar || 'Pridať do kalendára'} />
          </div>

          {/* Description */}
          {event.description && (
            <div className="mb-8">
              <RichText data={event.description} enableGutter={false} />
            </div>
          )}

          {/* Related contacts */}
          {relatedContacts && relatedContacts.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4">{t.relatedContactsHeading || 'Súvisiace kontakty'}</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedContacts.map((contact) => (
                  <ContactReferenceCard key={contact.id} contact={contact as any} locale={locale} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug, locale = defaultLocale } = await paramsPromise
  const event = await queryEventBySlug({ slug, locale })
  const meta = await generateMeta({ doc: event })

  if (event?.id) {
    const serverUrl = getServerSideURL()
    const languages: Record<string, string> = {}
    for (const loc of locales) {
      const doc = await getPayload({ config: configPromise }).then((p) =>
        p.findByID({ collection: 'events', id: event.id, locale: loc, select: { slug: true } }),
      )
      if (doc?.slug) {
        const segment = loc === 'en' ? 'events' : 'udalosti'
        languages[loc] = `${serverUrl}/${loc}/archive/${segment}/${doc.slug}`
      }
    }
    if (Object.keys(languages).length > 0) meta.alternates = { languages }
  }

  return meta
}

const queryEventBySlug = cache(async ({ slug, locale }: { slug: string; locale?: Locale }) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'events',
    depth: 2,
    draft,
    limit: 1,
    locale: locale || defaultLocale,
    fallbackLocale: defaultLocale,
    overrideAccess: draft,
    where: { slug: { equals: slug } },
  })

  return result.docs?.[0] || null
})
