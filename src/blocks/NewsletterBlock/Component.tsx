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
  const categoryId =
    scope === 'article-category' && articleCategory
      ? typeof articleCategory === 'object'
        ? (articleCategory as ArticleCategory).id
        : articleCategory
      : undefined
  const categoryName =
    typeof articleCategory === 'object' ? (articleCategory as ArticleCategory).title : undefined

  const eventId =
    scope === 'event' && event
      ? typeof event === 'object'
        ? (event as Event).id
        : event
      : undefined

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
