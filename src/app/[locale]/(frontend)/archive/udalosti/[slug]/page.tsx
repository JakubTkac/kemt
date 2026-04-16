import type { Metadata } from 'next'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { type Locale, locales, defaultLocale } from '@/i18n/config'
import { generateMeta } from '@/utilities/generateMeta'
import { getServerSideURL } from '@/utilities/getURL'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { EventTranslation, Event, Calendar, Contact } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import RichText from '@/components/RichText'
import { MiniCalendar } from '@/blocks/CalendarView/MiniCalendar'
import { ContactReferenceCard } from '@/blocks/ContactReference/Component'
import { EventIcsButton } from './IcsButton'
import { CalendarDays } from 'lucide-react'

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

const eventsPath: Record<string, string> = { sk: 'udalosti', en: 'events' }

export default async function EventDetailPage({ params: paramsPromise }: Args) {
  const { slug, locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const event = await queryEventBySlug({ slug: decodedSlug, locale })

  if (!event) {
    // Slug might be from another locale — find and redirect
    const payload = await getPayload({ config: configPromise })
    for (const otherLocale of locales) {
      if (otherLocale === locale) continue
      const otherResult = await payload.find({
        collection: 'events',
        limit: 1,
        locale: otherLocale,
        fallbackLocale: false,
        pagination: false,
        where: { slug: { equals: decodedSlug } },
      })
      if (otherResult.docs?.[0]) {
        const currentLocResult = await payload.find({
          collection: 'events',
          limit: 1,
          locale,
          fallbackLocale: false,
          pagination: false,
          select: { slug: true },
          where: { id: { equals: otherResult.docs[0].id } },
        })
        const currentSlug = currentLocResult.docs?.[0]?.slug
        if (currentSlug) {
          const pathSegment = eventsPath[locale] || 'udalosti'
          redirect(`/${locale}/archive/${pathSegment}/${currentSlug}`)
        } else {
          const otherPathSegment = eventsPath[otherLocale] || 'udalosti'
          redirect(`/${otherLocale}/archive/${otherPathSegment}/${decodedSlug}?localeFallback=1`)
        }
      }
    }
    notFound()
  }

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

  const formatDate = (d: string) => {
    const dateStr = d.includes('T') ? d.split('T')[0] : d
    const date = new Date(dateStr + 'T00:00:00')
    return `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()}`
  }

  const startDateStr = event.startDate?.includes('T') ? event.startDate.split('T')[0] : event.startDate
  const endDateStr = event.endDate ? (event.endDate.includes('T') ? event.endDate.split('T')[0] : event.endDate) : null
  const isMultiDay = endDateStr && endDateStr !== startDateStr
  const hasTime = !event.allDay && event.startTime

  const breadcrumbs = [
    { label: t.breadcrumb || 'Udalosti', href: `/archive/${locale === 'en' ? 'events' : 'udalosti'}` },
    { label: event.title, href: null },
  ]

  const dayNames = (t.dayNames || 'ne,po,ut,st,št,pi,so').split(',')
  const monthNames = (t.monthNames || 'január,február,marec,apríl,máj,jún,júl,august,september,október,november,december').split(',')

  // Related contacts
  const relatedContacts = event.relatedContacts as Contact[] | undefined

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

          <h1 className="text-2xl font-bold mt-4 mb-6 md:text-4xl lg:text-5xl">{event.title}</h1>

          <hr className="border-border mb-6" />

          {/* Published date */}
          {event.publishedAt && (
            <div className="flex justify-end mb-4">
              <span className="flex items-center gap-1.5 text-sm md:text-base font-medium">
                <CalendarDays className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                {formatDate(event.publishedAt)}
              </span>
            </div>
          )}

          {/* Date & Time + ICS */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
            <div className="flex gap-8">
              {isMultiDay ? (
                <div>
                  <div className="text-sm text-muted-foreground">{t.dateLabel || 'Dátum'}</div>
                  <div className="font-bold">
                    {formatDate(startDateStr)} - {formatDate(endDateStr)}
                  </div>
                </div>
              ) : hasTime ? (
                <>
                  <div>
                    <div className="text-sm text-muted-foreground">{t.dateLabel || 'Dátum'}</div>
                    <div className="font-bold">{formatDate(startDateStr)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">{t.timeLabel || 'Čas'}</div>
                    <div className="font-bold">
                      {event.startTime}
                      {event.endTime && ` - ${event.endTime}`}
                    </div>
                  </div>
                </>
              ) : (
                <div>
                  <div className="text-sm text-muted-foreground">{t.dateLabel || 'Dátum'}</div>
                  <div className="font-bold">{formatDate(startDateStr)}</div>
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

          {/* Related article */}
          {event.relatedArticle && typeof event.relatedArticle === 'object' && (
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4">{t.relatedArticleHeading || 'Súvisiaci článok'}</h3>
              <Link
                href={`/archive/${locale === 'en' ? 'articles' : 'clanky'}/${(event.relatedArticle as { slug?: string }).slug}`}
                className="inline-flex items-center gap-2 text-link hover:text-link-hover underline font-medium"
              >
                {(event.relatedArticle as { title?: string }).title}
              </Link>
            </div>
          )}

          {/* Related contacts */}
          {relatedContacts && relatedContacts.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4">{t.relatedContactsHeading || 'Súvisiace kontakty'}</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {relatedContacts.map((contact) => (
                  <ContactReferenceCard key={contact.id} contact={contact as Contact} locale={locale} />
                ))}
              </div>
            </div>
          )}

          {/* Related subjects */}
          {event.relatedSubjects && Array.isArray(event.relatedSubjects) && event.relatedSubjects.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-4">{t.relatedSubjectsHeading || 'Súvisiace predmety'}</h3>
              <ul className="space-y-2">
                {(event.relatedSubjects as { id: number; name?: string; slug?: string }[]).map((subject) => (
                  <li key={subject.id}>
                    <Link
                      href={`/archive/${locale === 'en' ? 'subjects' : 'predmety'}/${subject.slug}`}
                      className="text-link hover:text-link-hover underline"
                    >
                      {subject.name}
                    </Link>
                  </li>
                ))}
              </ul>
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
  const eventsSegment = locale === 'en' ? 'events' : 'udalosti'
  const meta = await generateMeta({ doc: event, pathname: `/${locale}/archive/${eventsSegment}/${slug}` })

  if (event?.id) {
    const serverUrl = getServerSideURL()
    const languages: Record<string, string> = {}
    for (const loc of locales) {
      const doc = await getPayload({ config: configPromise }).then((p) =>
        p.findByID({ collection: 'events', id: event.id, locale: loc, fallbackLocale: false, select: { slug: true } }),
      )
      if (doc?.slug) {
        const segment = loc === 'en' ? 'events' : 'udalosti'
        languages[loc] = `${serverUrl}/${loc}/archive/${segment}/${doc.slug}`
      }
    }
    if (Object.keys(languages).length > 0) meta.alternates = { ...meta.alternates, languages }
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
