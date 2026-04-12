'use client'

import React, { useCallback, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import type { Article, ArticleCategory } from '@/payload-types'
import { ArticleCard } from '@/components/ArticleCard'
import { ArticlesPagination } from '@/components/ArticlesPagination'
import { Search, X, Rss, CalendarDays } from 'lucide-react'

interface ArticleListingClientProps {
  heading: string
  searchPlaceholder?: string
  dateFromLabel?: string
  dateToLabel?: string
  datePublishedLabel?: string
  noResultsLabel?: string
  rssUrl?: string
  articles: Article[]
  categories: ArticleCategory[]
  totalPages: number
  currentPage: number
  activeCategorySlug: string | null
  activeSearch: string | null
  activeDateFrom: string | null
  activeDateTo: string | null
}

export const ArticleListingClient: React.FC<ArticleListingClientProps> = ({
  heading,
  searchPlaceholder = 'Hľadať články',
  dateFromLabel = 'od',
  dateToLabel = 'do',
  datePublishedLabel = 'Dátum publikovania',
  noResultsLabel = 'Žiadne články.',
  rssUrl,
  articles,
  categories,
  totalPages,
  currentPage,
  activeCategorySlug,
  activeSearch,
  activeDateFrom,
  activeDateTo,
}) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [searchValue, setSearchValue] = useState(activeSearch || '')
  const [dateFromValue, setDateFromValue] = useState(activeDateFrom || '')
  const [dateToValue, setDateToValue] = useState(activeDateTo || '')

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString())
      for (const [key, value] of Object.entries(updates)) {
        if (value !== null && value !== '') {
          params.set(key, value)
        } else {
          params.delete(key)
        }
      }
      // Reset to page 1 when any filter changes
      if (!('page' in updates)) {
        params.delete('page')
      }
      const qs = params.toString()
      router.push(qs ? `?${qs}` : '?', { scroll: false })
    },
    [router, searchParams],
  )

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateParams({ search: searchValue || null })
  }

  const handleDateSubmit = () => {
    updateParams({
      startDate: dateFromValue || null,
      endDate: dateToValue || null,
    })
  }

  const toggleCategory = (slug: string) => {
    updateParams({ category: activeCategorySlug === slug ? null : slug })
  }

  // RSS URL for active category
  const activeRssUrl =
    activeCategorySlug && rssUrl ? `${rssUrl}_${activeCategorySlug}` : rssUrl || null

  return (
    <section className="container mx-auto px-4">
      {/* Heading with RSS */}
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground">{heading}</h1>
        {rssUrl && (
          <a href={rssUrl} target="_blank" rel="noopener noreferrer" aria-label="RSS Feed">
            <Rss className="w-6 h-6 text-foreground" />
          </a>
        )}
      </div>

      {/* Filter bar */}
      <div className="flex w-full flex-col border-b pb-10 gap-7">
        <div className="flex flex-wrap items-end justify-between gap-10">
          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="flex flex-1 min-w-[200px] max-w-md">
            <input
              type="search"
              placeholder={searchPlaceholder}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="flex-1 h-14 bg-secondary px-4 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              className="h-14 w-14 flex items-center justify-center bg-foreground text-background flex-shrink-0"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Date range */}
          <div className="flex flex-wrap items-center gap-2 md:flex-nowrap lg:w-auto">
            <div className="flex w-full items-center justify-center gap-2 lg:w-auto">
              <CalendarDays className="w-5 h-5 text-foreground flex-shrink-0" />
              <span className="text-base text-foreground whitespace-nowrap">
                {datePublishedLabel}
              </span>
            </div>

            <div className="flex items-center bg-secondary px-4 py-3 gap-2">
              <span className="text-base font-bold">{dateFromLabel}</span>
              <input
                type="date"
                value={dateFromValue}
                onChange={(e) => {
                  setDateFromValue(e.target.value)
                  setTimeout(handleDateSubmit, 0)
                }}
                onBlur={handleDateSubmit}
                className="date-dmy bg-transparent text-base focus:outline-none"
              />
            </div>

            <div className="flex items-center bg-secondary px-4 py-3 gap-2">
              <span className="text-base font-bold">{dateToLabel}</span>
              <input
                type="date"
                value={dateToValue}
                onChange={(e) => {
                  setDateToValue(e.target.value)
                  setTimeout(handleDateSubmit, 0)
                }}
                onBlur={handleDateSubmit}
                className="date-dmy bg-transparent text-base focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category pills */}
      <div className="flex flex-wrap items-center gap-2 mt-10 mb-6">
        {categories.map((cat) => {
          const isActive = activeCategorySlug === cat.slug
          return (
            <React.Fragment key={cat.id}>
              <button
                type="button"
                onClick={() => toggleCategory(cat.slug || '')}
                className={`flex items-center gap-2 px-4 py-2 text-base transition-all border ${
                  isActive
                    ? 'bg-foreground text-background border-foreground'
                    : 'bg-white text-foreground border-foreground hover:bg-gray-50'
                }`}
              >
                <span>{cat.title}</span>
                {isActive && <X className="w-4 h-4" />}
              </button>
              {isActive && activeRssUrl && (
                <a
                  href={activeRssUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`RSS feed for ${cat.title}`}
                >
                  <Rss className="w-6 h-6 text-foreground" />
                </a>
              )}
            </React.Fragment>
          )
        })}
      </div>

      {/* Articles list */}
      <div className="bg-secondary flex h-fit w-full flex-col gap-6 py-5">
        {articles.length > 0 ? (
          <div className="flex flex-col gap-5 py-6 px-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground py-8 text-center">{noResultsLabel}</p>
        )}
      </div>

      {/* Pagination */}
      <ArticlesPagination currentPage={currentPage} totalPages={totalPages} />
    </section>
  )
}
