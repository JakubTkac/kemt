import React from 'react'
import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'
import type { LatestArticlesBlock } from '@/payload-types'
import { LatestArticlesClient } from './Component.client'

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

  const result = await payload.find({
    collection: 'articles',
    where,
    sort: '-publishedAt',
    limit: limit ?? 3,
    depth: 1,
    locale: payloadLocale,
  })

  if (!result.docs || result.docs.length === 0) return null

  const basePath = payloadLocale === 'en' ? '/en/archive/articles' : '/sk/archive/clanky'
  const viewAllUrl = categorySlug
    ? `${basePath}?category=${encodeURIComponent(categorySlug)}`
    : basePath

  return (
    <LatestArticlesClient
      heading={heading}
      viewAllLabel={viewAllLabel ?? undefined}
      viewAllUrl={viewAllUrl}
      articles={result.docs}
      categoryTitle={categoryTitle ?? undefined}
      locale={locale}
      buttonStyle={buttonStyle ?? undefined}
      cardStyle={cardStyle ?? undefined}
    />
  )
}
