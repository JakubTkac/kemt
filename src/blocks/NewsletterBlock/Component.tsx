import React from 'react'
import type { NewsletterBlock as NewsletterBlockProps, ArticleCategory, Event } from '@/payload-types'
import { NewsletterSection } from '@/components/NewsletterSection'

export const NewsletterBlockComponent: React.FC<NewsletterBlockProps & { locale?: string }> = ({
  scope,
  heading,
  description,
  articleCategory,
  event,
  locale,
}) => {
  const categoryDoc =
    articleCategory && typeof articleCategory === 'object'
      ? (articleCategory as ArticleCategory)
      : null
  const categoryRelationId =
    categoryDoc?.id ??
    (typeof articleCategory === 'number' || typeof articleCategory === 'string'
      ? articleCategory
      : undefined)

  const categoryId =
    scope === 'article-category' ? categoryRelationId : undefined
  const categoryName = categoryDoc?.title

  const eventDoc = event && typeof event === 'object' ? (event as Event) : null
  const eventRelationId =
    eventDoc?.id ??
    (typeof event === 'number' || typeof event === 'string' ? event : undefined)

  const eventId =
    scope === 'event' ? eventRelationId : undefined

  const targetId = scope === 'event' ? eventId : scope === 'article-category' ? categoryId : undefined

  return (
    <NewsletterSection
      scope={scope}
      targetId={targetId}
      categoryId={scope === 'article-all' ? categoryId : undefined}
      categoryName={categoryName ?? undefined}
      heading={heading || undefined}
      description={description || undefined}
      locale={locale}
      variant="card"
    />
  )
}
