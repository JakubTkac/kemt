import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { generateMeta } from '@/utilities/generateMeta'
import { getArchiveListingMeta } from '@/utilities/getArchiveListingMeta'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { ArticleListingBlockComponent } from '@/blocks/ArticleListing/Component'
import { type Locale, defaultLocale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { ArticleTranslation } from '@/payload-types'

type Args = {
  params: Promise<{
    locale?: Locale
  }>
  searchParams: Promise<Record<string, string | undefined>>
}

export default async function ArticlesIndexPage({
  params: paramsPromise,
  searchParams: searchParamsPromise,
}: Args) {
  const { isEnabled: draft } = await draftMode()
  const { locale = defaultLocale } = await paramsPromise
  const searchParams = await searchParamsPromise

  const [page, t] = await Promise.all([
    queryArticleIndexPage({ locale }),
    (await getCachedGlobal('article-translations', 0, locale))() as Promise<ArticleTranslation>,
  ])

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
        <ArticleListingBlockComponent
          heading={t.listingHeading || 'Články'}
          searchPlaceholder={t.searchPlaceholder || 'Hľadať články'}
          datePublishedLabel={t.datePublishedLabel || 'Dátum publikovania'}
          dateFromLabel={t.dateFromLabel || 'od'}
          dateToLabel={t.dateToLabel || 'do'}
          noResultsLabel={t.noResults || 'Žiadne články.'}
          perPage={12}
          rssUrl={null}
          blockType="articleListing"
          blockName={null}
          locale={locale}
          searchParams={searchParams}
        />
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { locale = defaultLocale } = await paramsPromise
  const [page, t] = await Promise.all([
    queryArticleIndexPage({ locale }),
    (await getCachedGlobal('article-translations', 0, locale))() as Promise<ArticleTranslation>,
  ])
  const serverUrl = getServerSideURL()
  const pathname = locale === 'en' ? '/en/archive/articles' : '/sk/archive/clanky'
  const languages = {
    sk: `${serverUrl}/sk/archive/clanky`,
    en: `${serverUrl}/en/archive/articles`,
  }

  if (page) {
    const meta = await generateMeta({ doc: page, pathname })
    meta.alternates = { ...meta.alternates, languages }
    return meta
  }

  return getArchiveListingMeta({
    archiveKey: 'articles',
    locale,
    pathname,
    fallbackTitle: t.listingHeading || 'Články',
    languages,
  })
}

const queryArticleIndexPage = cache(async ({ locale }: { locale?: Locale }) => {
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
        equals: 'articleIndex',
      },
    },
  })

  return result.docs?.[0] || null
})
