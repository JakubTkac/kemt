import React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import type { LatestArticlesBlock } from '@/payload-types'
import { LatestArticlesClient } from './Component.client'

export const LatestArticles: React.FC<LatestArticlesBlock & { locale?: string }> = async (props) => {
  const { heading, viewAllLabel, viewAllUrl, category, limit, locale, buttonStyle, cardStyle } = props

  const categoryId = typeof category === 'object' ? category.id : category
  if (!categoryId) return null

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'articles',
    where: {
      category: { equals: categoryId },
      _status: { equals: 'published' },
    },
    sort: '-publishedAt',
    limit: limit ?? 3,
    depth: 1,
  })

  if (!result.docs || result.docs.length === 0) return null

  const categoryTitle = typeof category === 'object' ? category.title : undefined

  return (
    <LatestArticlesClient
      heading={heading}
      viewAllLabel={viewAllLabel ?? undefined}
      viewAllUrl={viewAllUrl ?? undefined}
      articles={result.docs}
      categoryTitle={categoryTitle ?? undefined}
      locale={locale}
      buttonStyle={buttonStyle ?? undefined}
      cardStyle={cardStyle ?? undefined}
    />
  )
}
