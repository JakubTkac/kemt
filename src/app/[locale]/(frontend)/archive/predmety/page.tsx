import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { SubjectListingServer } from './SubjectListingServer'
import { type Locale, defaultLocale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { SubjectTranslation } from '@/payload-types'

type Args = {
  params: Promise<{
    locale?: Locale
  }>
  searchParams: Promise<Record<string, string | undefined>>
}

export default async function SubjectsIndexPage({
  params: paramsPromise,
  searchParams: searchParamsPromise,
}: Args) {
  const { isEnabled: draft } = await draftMode()
  const { locale = defaultLocale } = await paramsPromise
  const searchParams = await searchParamsPromise

  const page = await querySubjectIndexPage({ locale })

  if (page) {
    return (
      <article>
        {draft && <LivePreviewListener />}
        <RenderBlocks blocks={page.layout} locale={locale} searchParams={searchParams} />
      </article>
    )
  }

  return (
    <article>
      {draft && <LivePreviewListener />}
      <div className="my-16">
        <SubjectListingServer locale={locale} searchParams={searchParams} />
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { locale = defaultLocale } = await paramsPromise
  const serverUrl = getServerSideURL()
  const t = (await getCachedGlobal('subject-translations', 0, locale)()) as SubjectTranslation

  return {
    title: t.listingHeading || 'Predmety',
    alternates: {
      languages: {
        sk: `${serverUrl}/sk/archive/predmety`,
        en: `${serverUrl}/en/archive/predmety`,
      },
    },
  }
}

const querySubjectIndexPage = cache(async ({ locale }: { locale?: Locale }) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    locale: locale || defaultLocale,
    pagination: false,
    overrideAccess: draft,
    where: {
      pageType: {
        equals: 'subjectIndex',
      },
    },
  })

  return result.docs?.[0] || null
})
