import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import type { Article, Media, ArticleCategory } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { extractTextFromBlocks } from '@/utilities/extractTextFromBlocks'
import { cn } from '@/utilities/ui'

const articlesPath: Record<string, string> = {
  sk: 'clanky',
  en: 'articles',
}

function formatDate(dateString: string, locale: string): string {
  return new Date(dateString).toLocaleDateString(locale === 'sk' ? 'sk-SK' : 'en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export function ArticleReferenceCard({
  article,
  locale,
  placeholder = 'KPS',
}: {
  article: Article
  locale: string
  placeholder?: string
}) {
  const pathSegment = articlesPath[locale] || 'clanky'
  const href = `/archive/${pathSegment}/${article.slug}`
  const image = article.heroImage as Media | undefined
  const category = article.category as ArticleCategory | undefined
  const excerpt =
    article.meta?.description || extractTextFromBlocks(article.layout as Record<string, unknown>[])
  const imgSrc = image ? getMediaUrl(image.sizes?.medium?.url || image.url, image.updatedAt) : null

  return (
    <article>
      <Link
        href={href}
        className="group block w-full no-underline bg-white hover:shadow-lg transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <div className="relative aspect-2/1 w-full bg-white overflow-hidden">
          {imgSrc ? (
            <Image
              src={imgSrc}
              alt={image?.alt || article.title}
              fill
              className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-primary">
              <span className="text-primary-foreground text-4xl font-bold" aria-hidden="true">
                {placeholder}
              </span>
            </div>
          )}
        </div>

        <div className="flex h-full flex-col justify-between gap-sp px-px py-py">
          <div className="flex flex-col items-start gap-2">
            <h3 className="text-block-sm sm:text-block-lg font-semibold text-foreground leading-tight line-clamp-2 group-hover:underline underline-offset-4 decoration-primary decoration-2">
              {article.title}
            </h3>
            {excerpt && (
              <span className="text-block-base text-foreground line-clamp-3 sm:line-clamp-4">
                {excerpt}
              </span>
            )}
          </div>

          <div className="flex w-full items-center justify-between leading-4 text-block-xs">
            <div className="flex items-center gap-2 align-middle w-full">
              {category?.title && (
                <span className="text-foreground text-block-xs font-medium">{category.title}</span>
              )}
            </div>
            {article.publishedAt && (
              <div className="flex items-center justify-end gap-2 align-middle w-full flex-wrap">
                <span className="px-2" aria-hidden="true">
                  |
                </span>
                <time dateTime={article.publishedAt} className="text-block-xs font-medium">
                  {formatDate(article.publishedAt, locale)}
                </time>
              </div>
            )}
          </div>
        </div>

        <div className="h-1 w-full bg-primary transition-all group-hover:h-2" />
      </Link>
    </article>
  )
}

export const ArticleReferenceBlockInner: React.FC<{
  articles?: (Article | number)[]
  locale?: string
  placeholder?: string
  nestedRichText?: boolean
}> = ({ articles, locale = 'sk', placeholder = 'KPS', nestedRichText = false }) => {
  if (!articles || articles.length === 0) return null

  const populated = articles.filter((a): a is Article => typeof a !== 'number')

  if (populated.length === 0) return null

  return (
    <div className={cn(!nestedRichText && 'container mx-auto px-px-sm')}>
      <div
        className={cn(
          'grid grid-cols-1 gap-sp-md',
          !nestedRichText && 'sm:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {populated.map((article) => (
          <ArticleReferenceCard
            key={article.id}
            article={article}
            locale={locale}
            placeholder={placeholder}
          />
        ))}
      </div>
    </div>
  )
}
