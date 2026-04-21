'use client'

import React, { useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Article, Media } from '@/payload-types'
import { ArrowRight } from 'lucide-react'
import * as Separator from '@radix-ui/react-separator'
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'
import { DotNav } from '@/components/DotNav'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { useSwipe } from '@/utilities/useSwipe'
import { getButtonVariant, getBlockVariant } from '@/utilities/blockStyles'
import { toSlug } from '@/utilities/toSlug'
import { useWebsiteSettings } from '@/providers/WebsiteSettingsContext'

interface LatestArticlesClientProps {
  heading: string
  viewAllLabel?: string
  viewAllUrl?: string
  articles: Article[]
  categoryTitle?: string
  locale?: string
  buttonStyle?: string
  cardStyle?: string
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

function ArticleCard({ article, locale, cardStyle }: { article: Article; locale?: string; cardStyle?: string }) {
  const settings = useWebsiteSettings()
  const placeholder = settings?.departmentName || 'KPS'
  const image = article.heroImage as Media | undefined
  const categoryTitle = typeof article.category === 'object' ? article.category.title : null
  const pathSegment = articlesPath[locale || 'sk'] || 'clanky'
  const v = getBlockVariant(cardStyle || 'secondary')
  const bgOnly = v.bg.split(' ').filter((c: string) => !c.startsWith('border')).join(' ')
  return (
    <article className="h-full">
      <Link
        href={`/archive/${pathSegment}/${article.slug}`}
        className={`flex h-full flex-col overflow-hidden border-b-[length:var(--bar-xl)] ${v.accent} ${bgOnly || 'bg-card'} ${v.text} hover:shadow-lg transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${cardStyle === 'outline' ? 'border-x border-t border-secondary' : cardStyle === 'outlinePrimary' ? 'border-x border-t border-primary' : ''}`}
      >
        {/* Image — 2:1 aspect ratio */}
        <div className={`relative aspect-[2/1] overflow-hidden ${bgOnly || 'bg-secondary'}`}>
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
              <span className={`text-6xl font-bold ${v.title}`} aria-hidden="true">
                {placeholder}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between gap-sp px-px py-py-md">
          <h3 className="text-block-base font-semibold leading-snug line-clamp-3">{article.title}</h3>

          <div>
            <Separator.Root decorative className="w-full h-[1px] bg-border mb-3" />

            <div className="flex items-center justify-between text-block-sm opacity-60" style={{ color: 'inherit' }}>
              {categoryTitle && <span>{categoryTitle}</span>}
              {article.publishedAt && (
                <div className="flex items-center gap-2 ml-auto">
                  <Separator.Root
                    decorative
                    orientation="vertical"
                    className={`w-0.5 h-4 ${v.accent.replace('border-', 'bg-')}`}
                  />
                  <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}

export const LatestArticlesClient: React.FC<LatestArticlesClientProps> = ({
  heading,
  viewAllLabel,
  viewAllUrl,
  articles,
  locale,
  buttonStyle,
  cardStyle,
}) => {
  const [activeMobile, setActiveMobile] = useState(0)
  const total = articles.length
  const btnClass = `items-center gap-2 px-px-sm py-py-xs rounded text-block-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${getButtonVariant(buttonStyle)}`

  const [slidePhase, setSlidePhase] = useState<'idle' | 'out' | 'in'>('idle')
  const [slideDir, setSlideDir] = useState<'left' | 'right'>('left')

  const animateTo = useCallback((index: number, dir: 'left' | 'right') => {
    if (!total || slidePhase !== 'idle') return
    setSlideDir(dir)
    setSlidePhase('out')
    setTimeout(() => {
      setActiveMobile((index + total) % total)
      setSlidePhase('in')
      requestAnimationFrame(() => requestAnimationFrame(() => setSlidePhase('idle')))
    }, 250)
  }, [total, slidePhase])

  const swipeHandlers = useSwipe({
    onSwipeLeft: () => animateTo(activeMobile + 1, 'left'),
    onSwipeRight: () => animateTo(activeMobile - 1, 'right'),
  })

  const slideTransform =
    slidePhase === 'out' ? `translateX(${slideDir === 'left' ? '-100%' : '100%'})`
    : slidePhase === 'in' ? `translateX(${slideDir === 'left' ? '100%' : '-100%'})`
    : 'translateX(0)'
  const slideTransition = slidePhase === 'in' ? 'none' : 'transform 250ms ease-in-out'

  const headingId = heading ? toSlug(heading) : 'latest-articles-heading'

  return (
    <section className="container mx-auto px-px-sm" aria-labelledby={headingId}>
      {/* Header row — desktop: inline, mobile: stacked */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-sp-sm mb-sp-lg">
        <h2 id={headingId} className="text-2xl lg:text-3xl font-bold text-foreground">
          {heading}
        </h2>
        {viewAllUrl && viewAllLabel && (
          <Link
            href={viewAllUrl}
            className={`hidden sm:inline-flex shrink-0 ${btnClass}`}
          >
            {viewAllLabel}
          </Link>
        )}
        {/* Mobile: button below heading */}
        {viewAllUrl && viewAllLabel && (
          <Link
            href={viewAllUrl}
            className={`sm:hidden inline-flex self-start ${btnClass}`}
          >
            {viewAllLabel}
          </Link>
        )}
      </div>

      {/* Desktop + Tablet grid: md:2cols, lg:3cols */}
      <div className="hidden h-auto w-full gap-sp md:grid md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} locale={locale} cardStyle={cardStyle} />
        ))}
      </div>

      {/* Mobile carousel */}
      <div className="md:hidden" role="region" aria-roledescription="carousel" aria-label={heading} {...swipeHandlers}>
        <VisuallyHidden.Root aria-live="polite" aria-atomic="true">
          Article {activeMobile + 1} of {articles.length}
        </VisuallyHidden.Root>

        <div className="overflow-hidden">
          <div
            role="group"
            aria-roledescription="slide"
            aria-label={`Article ${activeMobile + 1} of ${articles.length}`}
            style={{ transform: slideTransform, transition: slideTransition }}
          >
            <ArticleCard article={articles[activeMobile]} locale={locale} cardStyle={cardStyle} />
          </div>
        </div>

        <DotNav
          total={articles.length}
          active={activeMobile}
          onSelect={(i) => animateTo(i, i > activeMobile ? 'left' : 'right')}
          ariaLabel="Article navigation"
          className="mt-4"
        />

        {/* Mobile view-all button (full width, below dots) */}
        {viewAllUrl && viewAllLabel && (
          <Link
            href={viewAllUrl}
            className={`flex justify-center mt-sp-md ${btnClass}`}
          >
            {viewAllLabel}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </section>
  )
}
