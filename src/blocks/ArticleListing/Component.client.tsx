'use client'

import React, { useCallback, useState } from 'react'
import type { Article, ArticleCategory } from '@/payload-types'
import { ArticleCard } from '@/components/ArticleCard'
import { ArticlesPagination } from '@/components/ArticlesPagination'
import { Search, X, Rss, CalendarDays, Loader2 } from 'lucide-react'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { toSlug } from '@/utilities/toSlug'
import { NewsletterSection } from '@/components/NewsletterSection'

interface ArticleListingClientProps {
  heading: string
  searchPlaceholder?: string
  dateFromLabel?: string
  dateToLabel?: string
  datePublishedLabel?: string
  categoriesLabel?: string
  noResultsLabel?: string
  pageLabel?: string
  paginationAriaLabel?: string
  rssUrl?: string
  articles: Article[]
  categories: ArticleCategory[]
  totalPages: number
  currentPage: number
  activeCategorySlug: string | null
  activeSearch: string | null
  activeDateFrom: string | null
  activeDateTo: string | null
  perPage: number
  locale: string
}

interface FetchResult {
  docs: Article[]
  totalPages: number
  page: number
}

async function fetchArticles(params: {
  locale: string
  page: number
  perPage: number
  categoryId?: number | null
  search?: string | null
  dateFrom?: string | null
  dateTo?: string | null
}): Promise<FetchResult> {
  const qs = new URLSearchParams()
  qs.set('limit', String(params.perPage))
  qs.set('page', String(params.page))
  qs.set('sort', '-publishedAt')
  qs.set('depth', '1')
  qs.set('locale', params.locale)
  qs.set('select[title]', 'true')
  qs.set('select[slug]', 'true')
  qs.set('select[heroImage]', 'true')
  qs.set('select[category]', 'true')
  qs.set('select[publishedAt]', 'true')
  qs.set('where[_status][equals]', 'published')

  if (params.categoryId) {
    qs.set('where[category][equals]', String(params.categoryId))
  }
  if (params.search) {
    qs.set('where[title][like]', params.search)
  }
  if (params.dateFrom) {
    qs.set('where[publishedAt][greater_than_equal]', params.dateFrom)
  }
  if (params.dateTo) {
    qs.set('where[publishedAt][less_than_equal]', params.dateTo + 'T23:59:59')
  }

  const res = await fetch(`/api/articles?${qs.toString()}`)
  if (!res.ok) throw new Error('Failed to fetch articles')
  return res.json()
}

// Date helpers — dd/mm/yyyy (UI) ↔ yyyy-mm-dd (ISO / API)
function formatDMY(iso: string | null | undefined): string {
  if (!iso) return ''
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!m) return ''
  return `${m[3]}/${m[2]}/${m[1]}`
}

function parseDMY(input: string): string | null {
  const m = input.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (!m) return null
  const [, dd, mm, yyyy] = m
  const day = Number(dd)
  const month = Number(mm)
  const year = Number(yyyy)
  if (month < 1 || month > 12 || day < 1 || day > 31) return null
  const d = new Date(Date.UTC(year, month - 1, day))
  if (d.getUTCFullYear() !== year || d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) {
    return null
  }
  return `${yyyy}-${mm}-${dd}`
}

export const ArticleListingClient: React.FC<ArticleListingClientProps> = ({
  heading,
  searchPlaceholder = 'Hľadať články',
  dateFromLabel = 'od',
  dateToLabel = 'do',
  datePublishedLabel = 'Dátum publikovania',
  categoriesLabel = 'Kategórie',
  noResultsLabel = 'Žiadne články.',
  pageLabel,
  paginationAriaLabel,
  rssUrl,
  articles: initialArticles,
  categories,
  totalPages: initialTotalPages,
  currentPage: initialPage,
  activeCategorySlug: initialCategorySlug,
  activeSearch: initialSearch,
  activeDateFrom: initialDateFrom,
  activeDateTo: initialDateTo,
  perPage,
  locale,
}) => {
  const [articles, setArticles] = useState(initialArticles)
  const [totalPages, setTotalPages] = useState(initialTotalPages)
  const [page, setPage] = useState(initialPage)
  const [categorySlug, setCategorySlug] = useState(initialCategorySlug)
  const [searchValue, setSearchValue] = useState(initialSearch || '')
  const [activeSearch, setActiveSearch] = useState(initialSearch)
  const [dateFromInput, setDateFromInput] = useState(formatDMY(initialDateFrom))
  const [dateToInput, setDateToInput] = useState(formatDMY(initialDateTo))
  const [activeDateFrom, setActiveDateFrom] = useState(initialDateFrom)
  const [activeDateTo, setActiveDateTo] = useState(initialDateTo)
  const [loading, setLoading] = useState(false)
  const ui = useUiTranslations()

  // Get category ID from slug
  const getCategoryId = useCallback(
    (slug: string | null) => {
      if (!slug) return null
      const cat = categories.find((c) => c.slug === slug)
      return cat?.id ?? null
    },
    [categories],
  )

  // Fetch articles when filters change
  const doFetch = useCallback(
    async (opts: {
      page: number
      categorySlug: string | null
      search: string | null
      dateFrom: string | null
      dateTo: string | null
    }) => {
      setLoading(true)
      try {
        const result = await fetchArticles({
          locale,
          page: opts.page,
          perPage,
          categoryId: getCategoryId(opts.categorySlug),
          search: opts.search,
          dateFrom: opts.dateFrom,
          dateTo: opts.dateTo,
        })
        setArticles(result.docs)
        setTotalPages(result.totalPages)
        setPage(result.page)
      } catch {
        // keep current state on error
      } finally {
        setLoading(false)
      }

      // Update URL without navigation
      const params = new URLSearchParams()
      if (opts.categorySlug) params.set('category', opts.categorySlug)
      if (opts.search) params.set('search', opts.search)
      if (opts.dateFrom) params.set('startDate', opts.dateFrom)
      if (opts.dateTo) params.set('endDate', opts.dateTo)
      if (opts.page > 1) params.set('page', String(opts.page))
      const qs = params.toString()
      window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname)
    },
    [locale, perPage, getCategoryId],
  )

  const toggleCategory = (slug: string) => {
    const newSlug = categorySlug === slug ? null : slug
    setCategorySlug(newSlug)
    doFetch({ page: 1, categorySlug: newSlug, search: activeSearch, dateFrom: activeDateFrom, dateTo: activeDateTo })
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const val = searchValue || null
    setActiveSearch(val)
    doFetch({ page: 1, categorySlug, search: val, dateFrom: activeDateFrom, dateTo: activeDateTo })
  }

  const commitDateRange = (fromIso: string | null, toIso: string | null) => {
    setActiveDateFrom(fromIso)
    setActiveDateTo(toIso)
    doFetch({
      page: 1,
      categorySlug,
      search: activeSearch,
      dateFrom: fromIso,
      dateTo: toIso,
    })
  }

  const handleDateFromInput = (val: string) => {
    setDateFromInput(val)
    if (val === '') {
      commitDateRange(null, activeDateTo)
      return
    }
    const iso = parseDMY(val)
    if (iso) commitDateRange(iso, activeDateTo)
  }

  const handleDateToInput = (val: string) => {
    setDateToInput(val)
    if (val === '') {
      commitDateRange(activeDateFrom, null)
      return
    }
    const iso = parseDMY(val)
    if (iso) commitDateRange(activeDateFrom, iso)
  }

  const handlePageChange = (newPage: number) => {
    doFetch({ page: newPage, categorySlug, search: activeSearch, dateFrom: activeDateFrom, dateTo: activeDateTo })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // RSS URL for active category
  const activeRssUrl =
    categorySlug && rssUrl ? `${rssUrl}_${categorySlug}` : rssUrl || null

  return (
    <section className="container mx-auto px-px-sm" aria-label={heading || 'Articles'}>
      {/* Heading with RSS */}
      <div className="flex items-center gap-sp-sm mb-sp-md">
        <h1 id={heading ? toSlug(heading) : undefined} className="text-3xl lg:text-4xl font-bold text-foreground">{heading}</h1>
        {rssUrl && (
          <a href={rssUrl} target="_blank" rel="noopener noreferrer" aria-label={ui.rssFeedAriaLabel || 'RSS Feed'}>
            <Rss className="w-6 h-6 text-foreground" aria-hidden="true" />
          </a>
        )}
      </div>

      {/* Filter bar */}
      <div
        className="flex w-full flex-col border-b pb-section gap-sp-md"
        role="search"
        aria-label={searchPlaceholder}
      >
        <div className="flex flex-wrap items-end justify-between gap-sp-xl">
          {/* Search */}
          <form onSubmit={handleSearchSubmit} className="flex flex-1 min-w-[200px] max-w-md">
            <label htmlFor="article-search" className="sr-only">
              {searchPlaceholder}
            </label>
            <input
              id="article-search"
              type="search"
              placeholder={searchPlaceholder}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="flex-1 h-14 bg-secondary px-px-sm text-block-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="submit"
              className="h-14 w-14 flex items-center justify-center bg-foreground text-background flex-shrink-0"
              aria-label={searchPlaceholder}
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>
          </form>

          {/* Date range */}
          <div
            className="flex flex-wrap items-center gap-2 md:flex-nowrap lg:w-auto"
            role="group"
            aria-label={datePublishedLabel}
          >
            <div className="flex w-full items-center justify-center gap-2 lg:w-auto">
              <CalendarDays className="w-5 h-5 text-foreground flex-shrink-0" aria-hidden="true" />
              <span className="text-block-base text-foreground whitespace-nowrap">
                {datePublishedLabel}
              </span>
            </div>

            <span id="date-format-hint" className="sr-only">
              {locale === 'en'
                ? 'Format: day/month/year, e.g. 17/04/2026'
                : 'Formát: deň/mesiac/rok, napríklad 17/04/2026'}
            </span>

            <label
              htmlFor="date-from"
              className="flex items-center bg-secondary px-px-sm py-py-sm gap-2 cursor-text focus-within:ring-2 focus-within:ring-ring"
            >
              <span className="text-base font-bold" aria-hidden="true">
                {dateFromLabel}
              </span>
              <input
                id="date-from"
                type="text"
                inputMode="numeric"
                placeholder="dd/mm/yyyy"
                pattern="\d{2}/\d{2}/\d{4}"
                maxLength={10}
                value={dateFromInput}
                onChange={(e) => handleDateFromInput(e.target.value)}
                aria-label={`${datePublishedLabel} — ${dateFromLabel}`}
                aria-describedby="date-format-hint"
                className="min-w-0 w-[9ch] bg-transparent text-block-base placeholder:text-muted-foreground focus:outline-none"
              />
              {dateFromInput && (
                <button
                  type="button"
                  onClick={() => handleDateFromInput('')}
                  aria-label={`${ui.closeAriaLabel || 'Clear'} — ${dateFromLabel}`}
                  className="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              )}
            </label>

            <label
              htmlFor="date-to"
              className="flex items-center bg-secondary px-px-sm py-py-sm gap-2 cursor-text focus-within:ring-2 focus-within:ring-ring"
            >
              <span className="text-base font-bold" aria-hidden="true">
                {dateToLabel}
              </span>
              <input
                id="date-to"
                type="text"
                inputMode="numeric"
                placeholder="dd/mm/yyyy"
                pattern="\d{2}/\d{2}/\d{4}"
                maxLength={10}
                value={dateToInput}
                onChange={(e) => handleDateToInput(e.target.value)}
                aria-label={`${datePublishedLabel} — ${dateToLabel}`}
                aria-describedby="date-format-hint"
                className="min-w-0 w-[9ch] bg-transparent text-block-base placeholder:text-muted-foreground focus:outline-none"
              />
              {dateToInput && (
                <button
                  type="button"
                  onClick={() => handleDateToInput('')}
                  aria-label={`${ui.closeAriaLabel || 'Clear'} — ${dateToLabel}`}
                  className="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              )}
            </label>
          </div>
        </div>
      </div>

      {/* Category pills */}
      <div
        className="flex flex-wrap items-center gap-2 mt-sp-xl mb-sp-md"
        role="group"
        aria-label={categoriesLabel}
      >
        {categories.map((cat) => {
          const isActive = categorySlug === cat.slug
          return (
            <React.Fragment key={cat.id}>
              <button
                type="button"
                onClick={() => toggleCategory(cat.slug || '')}
                aria-pressed={isActive}
                className={`flex items-center gap-2 px-px-sm py-py-xs text-block-base transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-white text-foreground border-border hover:bg-secondary'
                }`}
              >
                <span>{cat.title}</span>
                {isActive && <X className="w-4 h-4" aria-hidden="true" />}
              </button>
              {isActive && activeRssUrl && (
                <a
                  href={activeRssUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${ui.rssFeedForAriaLabel || 'RSS feed for'} ${cat.title}`}
                >
                  <Rss className="w-6 h-6 text-foreground" />
                </a>
              )}
            </React.Fragment>
          )
        })}
      </div>

      {/* Articles list */}
      <div className={`bg-secondary flex h-fit w-full flex-col gap-sp-md py-py-md transition-opacity ${loading ? 'opacity-50' : ''}`}>
        {loading && (
          <div className="flex justify-center py-py">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        )}
        {articles.length > 0 ? (
          <div className="flex flex-col gap-sp py-py-lg px-px-lg">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          !loading && <p className="text-muted-foreground py-section text-center">{noResultsLabel}</p>
        )}
      </div>

      {/* Pagination */}
      <ArticlesPagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        pageLabel={pageLabel}
        navAriaLabel={paginationAriaLabel}
      />

      {/* Newsletter signup — after pagination, before footer */}
      {(() => {
        const activeCategory = categorySlug
          ? categories.find((c) => c.slug === categorySlug)
          : null
        return (
          <div className="mt-sp-xl">
            <NewsletterSection
              scope="article-all"
              locale={locale}
              variant="card"
              categoryId={activeCategory?.id}
              categoryName={activeCategory?.title}
            />
          </div>
        )
      })()}
    </section>
  )
}
