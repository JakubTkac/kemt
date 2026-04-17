import React from 'react'
import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'
import type { LatestArticlesBlock } from '@/payload-types'
import { LatestArticlesClient } from './Component.client'

const DEFAULT_LABELS: Record<string, string> = {
  sk: 'Všetky články',
  en: 'All articles',
}

function resolveViewAllLabel(raw: string | null | undefined, locale: string): string {
  const fallback = DEFAULT_LABELS[locale] || DEFAULT_LABELS.sk
  if (!raw || !raw.trim()) return fallback
  // Bridge for existing data: admin left the old hardcoded SK default
  // untranslated for EN — show the EN equivalent automatically.
  if (locale === 'en' && raw.trim() === DEFAULT_LABELS.sk) return DEFAULT_LABELS.en
  return raw
}

export const LatestArticles: React.FC<LatestArticlesBlock & { locale?: string }> = async (props) => {
  const { heading, viewAllLabel, category, limit, locale, buttonStyle, cardStyle } = props

  const payload = await getPayload({ config: configPromise })
  const payloadLocale = locale === 'en' ? 'en' : 'sk'

  // Category may arrive as full object (via depth) or as ID (when depth is low).
  // Resolve both cases so we always have id + slug + title available.
  let categoryId: number | null = null
  let categorySlug: string | null = null
  let categoryTitle: string | undefined

  if (category && typeof category === 'object') {
    categoryId = category.id
    categorySlug = category.slug ?? null
    categoryTitle = category.title
  } else if (typeof category === 'number') {
    categoryId = category
    const catDoc = await payload.findByID({
      collection: 'article-categories',
      id: category,
      locale: payloadLocale,
    })
    categorySlug = catDoc?.slug ?? null
    categoryTitle = catDoc?.title
  }

  const where: Where = { _status: { equals: 'published' } }
  if (categoryId) where.category = { equals: categoryId }

  const desiredLimit = limit ?? 3

  // Disable locale fallback so articles with no translation in the requested
  // locale come back with null title/slug — we then filter them out so only
  // articles actually translated to the current language are shown.
  const result = await payload.find({
    collection: 'articles',
    where,
    sort: '-publishedAt',
    limit: desiredLimit * 4,
    depth: 1,
    locale: payloadLocale,
    fallbackLocale: false,
  })

  const localized = (result.docs ?? []).filter(
    (a) => typeof a.title === 'string' && a.title.trim().length > 0,
  )
  const docs = localized.slice(0, desiredLimit)

  if (docs.length === 0) return null

  const basePath = payloadLocale === 'en' ? '/en/archive/articles' : '/sk/archive/clanky'
  const viewAllUrl = categorySlug
    ? `${basePath}?category=${encodeURIComponent(categorySlug)}`
    : basePath

  return (
    <LatestArticlesClient
      heading={heading}
      viewAllLabel={resolveViewAllLabel(viewAllLabel, payloadLocale)}
      viewAllUrl={viewAllUrl}
      articles={docs}
      categoryTitle={categoryTitle ?? undefined}
      locale={locale}
      buttonStyle={buttonStyle ?? undefined}
      cardStyle={cardStyle ?? undefined}
    />
  )
}
