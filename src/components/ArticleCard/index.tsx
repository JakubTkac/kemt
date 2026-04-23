'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import type { Article, Media, ArticleCategory } from '@/payload-types'
import { extractTextFromBlocks } from '@/utilities/extractTextFromBlocks'
import { getMediaSizeUrl } from '@/utilities/getMediaUrl'
import { useWebsiteSettings } from '@/providers/WebsiteSettingsContext'

const articlesPath: Record<string, string> = {
  sk: 'clanky',
  en: 'articles',
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const d = String(date.getDate()).padStart(2, '0')
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const y = date.getFullYear()
  return `${d}. ${m}. ${y}`
}

interface ArticleCardProps {
  article: Article
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const params = useParams()
  const locale = (params?.locale as string) || 'sk'
  const pathSegment = articlesPath[locale] || 'clanky'
  const settings = useWebsiteSettings()
  const placeholder = settings?.departmentName || 'KPS'
  const image = article.heroImage as Media | undefined
  const _category = article.category as ArticleCategory | undefined

  const description =
    article.meta?.description || extractTextFromBlocks(article.layout as Record<string, unknown>[])

  return (
    <article className="h-full">
      <Link
        href={`/archive/${pathSegment}/${article.slug}`}
        className="flex h-full cursor-pointer flex-col items-stretch justify-start bg-white md:min-h-element-2xl md:flex-row hover:shadow-md transition-shadow"
      >
        <div className="relative aspect-[16/10] md:aspect-auto md:w-[40%] bg-muted overflow-hidden flex-shrink-0">
          {image?.url ? (
            <Image
              src={getMediaSizeUrl(image, ['small', 'medium', 'thumbnail'])}
              alt={image.alt || article.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-primary">
              <span className="text-primary-foreground text-4xl font-bold" aria-hidden="true">
                {placeholder}
              </span>
            </div>
          )}
        </div>

        <div className="flex h-auto w-full grow flex-col justify-between gap-3 bg-white p-3 sm:p-4 lg:gap-4 lg:p-5">
          <div className="flex flex-col gap-2 min-w-0">
            <h3 className="text-lg font-bold text-foreground line-clamp-2 break-words">
              {article.title}
            </h3>
            {description && (
              <p className="text-muted-foreground text-sm line-clamp-3 break-words">
                {description}
              </p>
            )}
          </div>
          {article.publishedAt && (
            <time dateTime={article.publishedAt} className="text-muted-foreground text-sm">
              {formatDate(article.publishedAt)}
            </time>
          )}
        </div>
      </Link>
    </article>
  )
}
