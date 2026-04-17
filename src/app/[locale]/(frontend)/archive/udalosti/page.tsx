import type { Metadata } from 'next'
import React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { type Locale, locales, defaultLocale } from '@/i18n/config'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { EventTranslation } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'
import { generateMeta } from '@/utilities/generateMeta'
import { getArchiveListingMeta } from '@/utilities/getArchiveListingMeta'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { CalendarViewBlockComponent } from '@/blocks/CalendarView/Component'
import { draftMode } from 'next/headers'
import { NewsletterSection } from '@/components/NewsletterSection'

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

type Args = { params: Promise<{ locale?: Locale }> }

export default async function EventListingPage({ params: paramsPromise }: Args) {
  const { locale = defaultLocale } = await paramsPromise
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })
  const t = (await getCachedGlobal('event-translations', 0, locale as Locale)()) as EventTranslation

  // Check if there's a custom page with pageType='eventIndex'
  const customPage = await payload.find({
    collection: 'pages',
    where: { pageType: { equals: 'eventIndex' } },
    limit: 1,
    locale,
    draft,
    depth: 3,
  })

  const breadcrumbs = [{ label: t.breadcrumb || 'Udalosti', href: null }]

  if (customPage.docs.length > 0) {
    const page = customPage.docs[0]
    return (
      <>
        <div className="container mx-auto px-4">
          <Breadcrumbs items={breadcrumbs} locale={locale} />
          <div className="flex w-full flex-col border-b border-border pb-10 gap-7 mt-6">
            <h1 className="border-l-4 border-primary pl-3 text-3xl leading-tight font-semibold md:text-[39px]">
              {page.title}
            </h1>
          </div>
          <RenderBlocks blocks={page.layout} locale={locale} />
        </div>
        <NewsletterSection scope="event-all" locale={locale} variant="card" />
      </>
    )
  }

  // Default layout: heading + calendar view
  return (
    <>
      <div className="container mx-auto px-4">
        <Breadcrumbs items={breadcrumbs} locale={locale} />
        <div className="flex w-full flex-col border-b border-border pb-10 gap-7 mt-6">
          <h1 className="border-l-4 border-primary pl-3 text-3xl leading-tight font-semibold md:text-[39px]">
            {t.listingHeading || 'Detailný kalendár udalostí'}
          </h1>
        </div>
        <div className="py-10">
          <CalendarViewBlockComponent
            calendars={[]}
            showSelector={true}
            showFullscreenButton={false}
            locale={locale}
            blockType="calendarView"
          />
        </div>
      </div>
      <NewsletterSection scope="event-all" locale={locale} variant="card" />
    </>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { locale = defaultLocale } = await paramsPromise
  const serverUrl = getServerSideURL()
  const payload = await getPayload({ config: configPromise })

  const [customPage, t] = await Promise.all([
    payload.find({
      collection: 'pages',
      where: { pageType: { equals: 'eventIndex' } },
      limit: 1,
      locale,
      depth: 2,
    }),
    getCachedGlobal('event-translations', 0, locale as Locale)() as Promise<EventTranslation>,
  ])

  const languages: Record<string, string> = {}
  for (const loc of locales) {
    const seg = loc === 'en' ? 'events' : 'udalosti'
    languages[loc] = `${serverUrl}/${loc}/archive/${seg}`
  }
  const pathname = locale === 'en' ? '/en/archive/events' : '/sk/archive/udalosti'

  const page = customPage.docs[0]
  if (page) {
    const meta = await generateMeta({ doc: page, pathname })
    meta.alternates = { ...meta.alternates, languages }
    return meta
  }

  return getArchiveListingMeta({
    archiveKey: 'events',
    locale,
    pathname,
    fallbackTitle: t.listingHeading || 'Detailný kalendár udalostí',
    languages,
  })
}
