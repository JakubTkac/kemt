import React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import type { ArticleListingBlock } from '@/payload-types'
import { ArticleListingClient } from './Component.client'
import type { Locale } from '@/i18n/config'
import type { Where } from 'payload'

type Props = ArticleListingBlock & {
  locale?: Locale
  searchParams?: Record<string, string | undefined>
}

export const ArticleListingBlockComponent: React.FC<Props> = async (props) => {
  const {
    heading,
    searchPlaceholder,
    dateFromLabel,
    dateToLabel,
    datePublishedLabel,
    noResultsLabel,
    perPage,
    rssUrl,
    locale,
    searchParams,
  } = props

  const payload = await getPayload({ config: configPromise })
  const currentPage = Math.max(1, parseInt(searchParams?.page || '1', 10))
  const categorySlug = searchParams?.category || null
  const searchQuery = searchParams?.search || null
  const dateFrom = searchParams?.startDate || null
  const dateTo = searchParams?.endDate || null

  // Build where clause
  const conditions: Where[] = [{ _status: { equals: 'published' } }]

  // Category filter by slug
  if (categorySlug) {
    const catResult = await payload.find({
      collection: 'article-categories',
      where: { slug: { equals: categorySlug } },
      limit: 1,
      locale: locale || undefined,
    })
    if (catResult.docs[0]) {
      conditions.push({ category: { equals: catResult.docs[0].id } })
    }
  }

  // Search filter
  if (searchQuery) {
    conditions.push({ title: { like: searchQuery } })
  }

  // Date range filters
  if (dateFrom) {
    conditions.push({ publishedAt: { greater_than_equal: dateFrom } })
  }
  if (dateTo) {
    conditions.push({ publishedAt: { less_than_equal: dateTo + 'T23:59:59' } })
  }

  const [articlesResult, categoriesResult] = await Promise.all([
    payload.find({
      collection: 'articles',
      where: conditions.length > 1 ? { and: conditions } : conditions[0],
      sort: '-publishedAt',
      limit: perPage ?? 12,
      page: currentPage,
      depth: 1,
      locale: locale || undefined,
    }),
    payload.find({
      collection: 'article-categories',
      limit: 0,
      pagination: false,
      sort: 'title',
      locale: locale || undefined,
    }),
  ])

  return (
    <ArticleListingClient
      heading={heading}
      searchPlaceholder={searchPlaceholder ?? undefined}
      dateFromLabel={dateFromLabel ?? undefined}
      dateToLabel={dateToLabel ?? undefined}
      datePublishedLabel={datePublishedLabel ?? undefined}
      noResultsLabel={noResultsLabel ?? undefined}
      rssUrl={rssUrl ?? undefined}
      articles={articlesResult.docs}
      categories={categoriesResult.docs}
      totalPages={articlesResult.totalPages}
      currentPage={currentPage}
      activeCategorySlug={categorySlug}
      activeSearch={searchQuery}
      activeDateFrom={dateFrom}
      activeDateTo={dateTo}
    />
  )
}
