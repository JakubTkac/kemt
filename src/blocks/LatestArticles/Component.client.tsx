'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Article, Media } from '@/payload-types'
import { ArrowRight } from 'lucide-react'
import * as Separator from '@radix-ui/react-separator'
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'
import { DotNav } from '@/components/DotNav'
import { getMediaUrl } from '@/utilities/getMediaUrl'

interface LatestArticlesClientProps {
  heading: string
  viewAllLabel?: string
  viewAllUrl?: string
  articles: Article[]
  categoryTitle?: string
  locale?: string
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const d = String(date.getDate()).padStart(2, '0')
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const y = date.getFullYear()
  return `${d}. ${m}. ${y}`
}

const articlesPath: Record<string, string> = {
  sk: 'clanky',
  en: 'articles',
}

function ArticleCard({ article, locale }: { article: Article; locale?: string }) {
  const image = article.heroImage as Media | undefined
  const categoryTitle = typeof article.category === 'object' ? article.category.title : null
  const pathSegment = articlesPath[locale || 'sk'] || 'clanky'

  return (
    <Link
      href={`/archive/${pathSegment}/${article.slug}`}
      className="flex h-full flex-col overflow-hidden border-b-[length:var(--bar-xl)] border-primary bg-card text-card-foreground hover:shadow-lg transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      {/* Image — 2:1 aspect ratio */}
      <div className="relative aspect-[2/1] bg-primary overflow-hidden">
        {image?.url ? (
          <Image
            src={getMediaUrl(image.sizes?.medium?.url || image.url, image.updatedAt)}
            alt={image.alt || article.title}
            fill
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-primary-foreground/50 text-6xl font-bold" aria-hidden="true">
              FEI
            </span>
          </div>
        )}
      </div>

      {/* Content — flex-col justify-between, px-px py-py-md */}
      <div className="flex flex-1 flex-col justify-between gap-sp px-px py-py-md">
        <h3 className="text-block-base font-semibold leading-snug line-clamp-3">{article.title}</h3>

        <div>
          <Separator.Root decorative className="w-full h-[1px] bg-border mb-3" />

          <div className="flex items-center justify-between text-block-sm text-muted-foreground">
            {categoryTitle && <span>{categoryTitle}</span>}
            {article.publishedAt && (
              <div className="flex items-center gap-2 ml-auto">
                <Separator.Root
                  decorative
                  orientation="vertical"
                  className="w-0.5 h-4 bg-primary"
                />
                <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}

export const LatestArticlesClient: React.FC<LatestArticlesClientProps> = ({
  heading,
  viewAllLabel,
  viewAllUrl,
  articles,
  locale,
}) => {
  const [activeMobile, setActiveMobile] = useState(0)

  return (
    <section className="container mx-auto px-px-sm" aria-labelledby="latest-articles-heading">
      {/* Header row — desktop: inline, mobile: stacked */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sp-sm mb-sp-lg">
        <h2 id="latest-articles-heading" className="text-2xl lg:text-3xl font-bold text-foreground">
          {heading}
        </h2>
        {viewAllUrl && viewAllLabel && (
          <Link
            href={viewAllUrl}
            className="hidden sm:inline-flex items-center gap-2 px-px-sm py-py-xs border border-foreground rounded text-block-sm font-medium text-foreground hover:bg-foreground/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 shrink-0"
          >
            {viewAllLabel}
          </Link>
        )}
        {/* Mobile: button below heading */}
        {viewAllUrl && viewAllLabel && (
          <Link
            href={viewAllUrl}
            className="sm:hidden inline-flex self-start items-center gap-2 px-px-sm py-py-xs border border-foreground rounded text-block-sm font-medium text-foreground hover:bg-foreground/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {viewAllLabel}
          </Link>
        )}
      </div>

      {/* Desktop + Tablet grid: md:2cols, lg:3cols */}
      <div className="hidden h-auto w-full gap-sp md:grid md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} locale={locale} />
        ))}
      </div>

      {/* Mobile carousel */}
      <div className="md:hidden" role="region" aria-roledescription="carousel" aria-label={heading}>
        <VisuallyHidden.Root aria-live="polite" aria-atomic="true">
          Article {activeMobile + 1} of {articles.length}
        </VisuallyHidden.Root>

        <div
          role="group"
          aria-roledescription="slide"
          aria-label={`Article ${activeMobile + 1} of ${articles.length}`}
        >
          <ArticleCard article={articles[activeMobile]} locale={locale} />
        </div>

        {/* Dot navigation — left-aligned */}
        <DotNav
          total={articles.length}
          active={activeMobile}
          onSelect={setActiveMobile}
          ariaLabel="Article navigation"
          className="mt-4"
        />

        {/* Mobile view-all button (full width, below dots) */}
        {viewAllUrl && viewAllLabel && (
          <Link
            href={viewAllUrl}
            className="flex items-center justify-center gap-2 mt-sp-md px-px-sm py-py-xs border border-foreground rounded text-block-sm font-medium text-foreground hover:bg-foreground/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            {viewAllLabel}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  )
}
