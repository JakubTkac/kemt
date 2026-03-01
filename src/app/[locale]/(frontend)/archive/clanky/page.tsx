import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { generateMeta } from '@/utilities/generateMeta'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { ArticleListingBlockComponent } from '@/blocks/ArticleListing/Component'
import { type Locale, defaultLocale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'

type Args = {
  params: Promise<{
    locale?: Locale
  }>
  searchParams: Promise<Record<string, string | undefined>>
}

export default async function ArticlesIndexPage({ params: paramsPromise, searchParams: searchParamsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { locale = defaultLocale } = await paramsPromise
  const searchParams = await searchParamsPromise

  const page = await queryArticleIndexPage({ locale })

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
          heading={locale === 'sk' ? 'Články' : 'Articles'}
          searchPlaceholder={locale === 'sk' ? 'Hľadať články' : 'Search articles'}
          datePublishedLabel={locale === 'sk' ? 'Dátum publikovania' : 'Publication date'}
          dateFromLabel={locale === 'sk' ? 'od' : 'from'}
          dateToLabel={locale === 'sk' ? 'do' : 'to'}
          noResultsLabel={locale === 'sk' ? 'Žiadne články.' : 'No articles found.'}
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
  const page = await queryArticleIndexPage({ locale })
  const serverUrl = getServerSideURL()

  const meta = page
    ? await generateMeta({ doc: page })
    : {
        title: locale === 'sk' ? 'Články' : 'Articles',
      }

  meta.alternates = {
    languages: {
      sk: `${serverUrl}/sk/archive/clanky`,
      en: `${serverUrl}/en/archive/articles`,
    },
  }

  return meta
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
