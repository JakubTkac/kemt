import React from 'react'
import type { Article } from '@/payload-types'
import { getWebsiteSettings, getDepartmentName } from '@/utilities/getWebsiteSettings'
import { ArticleReferenceBlockInner } from './Inner'

export { ArticleReferenceCard } from './Inner'

export const ArticleReferenceBlockComponent = async ({
  articles,
  locale = 'sk',
}: {
  articles?: (Article | number)[]
  locale?: string
}) => {
  if (!articles || articles.length === 0) return null

  const settings = await getWebsiteSettings(locale)
  const placeholder = getDepartmentName(settings)

  return (
    <ArticleReferenceBlockInner articles={articles} locale={locale} placeholder={placeholder} />
  )
}
