import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { generateMeta } from '@/utilities/generateMeta'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { type Locale, locales, defaultLocale } from '@/i18n/config'
import { resolveTemplateMeta } from '@/utilities/resolveTemplateMeta'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const params: { locale: string; slug: string }[] = []

  for (const locale of locales) {
    const articles = await payload.find({
      collection: 'articles',
      draft: false,
      limit: 1000,
      locale,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
      },
    })

    for (const doc of articles.docs) {
      if (doc.slug) {
        params.push({ locale, slug: doc.slug })
      }
    }
  }

  return params
}

type Args = {
  params: Promise<{
    slug: string
    locale?: Locale
  }>
}

export default async function ArticleDetailPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug, locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const url = `/archive/clanky/${decodedSlug}`

  const [article, templatePage] = await Promise.all([
    queryArticleBySlug({ slug: decodedSlug, locale }),
    queryArticleDetailTemplate({ locale }),
  ])

  if (!article) {
    return <PayloadRedirects url={url} />
  }

  // If no template page exists, render just the redirects (page needs to be created in admin)
  if (!templatePage) {
    return <PayloadRedirects url={url} />
  }

  const { layout } = templatePage

  return (
    <article>
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <RenderBlocks blocks={layout} article={article} />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug, locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)

  const [article, templatePage] = await Promise.all([
    queryArticleBySlug({ slug: decodedSlug, locale }),
    queryArticleDetailTemplate({ locale }),
  ])

  if (!article) {
    return generateMeta({ doc: null })
  }

  // If article has its own SEO, use it directly
  if (article.meta?.title || article.meta?.description) {
    return generateMeta({ doc: article })
  }

  // Otherwise, resolve template page SEO with article data
  if (templatePage?.meta) {
    return generateMeta({
      doc: {
        ...article,
        meta: resolveTemplateMeta(templatePage.meta, article),
      },
    })
  }

  // Fallback: use article title as meta
  return generateMeta({ doc: article })
}

const queryArticleBySlug = cache(async ({ slug, locale }: { slug: string; locale?: Locale }) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'articles',
    draft,
    limit: 1,
    locale: locale || defaultLocale,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})

const queryArticleDetailTemplate = cache(async ({ locale }: { locale?: Locale }) => {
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
        equals: 'articleDetail',
      },
    },
  })

  return result.docs?.[0] || null
})
