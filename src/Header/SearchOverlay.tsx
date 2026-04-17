'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Search as SearchIcon, Loader2 } from 'lucide-react'
import { useDebounce } from '@/utilities/useDebounce'
import { useUiTranslations } from '@/providers/UiTranslationContext'

interface SearchResult {
  id: number | string
  title: string
  excerpt?: string
  email?: string
  phone?: string
  slug: string
  collection: 'pages' | 'contacts' | 'articles' | 'subjects' | 'events'
}

interface SearchResponse {
  pages: SearchResult[]
  contacts: SearchResult[]
  articles: SearchResult[]
  events: SearchResult[]
  subjects: SearchResult[]
}

interface SearchOverlayProps {
  isOpen: boolean
  onClose: () => void
  locale: string
  searchLabel?: string
}

// collectionLabels moved into component body, sourced from ui-translations context

function getResultUrl(result: SearchResult, locale: string): string {
  switch (result.collection) {
    case 'pages':
      return `/${locale}/${result.slug}`
    case 'articles':
      return `/${locale}/archive/clanky/${result.slug}`
    case 'contacts':
      return `/${locale}/archive/kontakty/${result.slug}`
    case 'subjects':
      return `/${locale}/archive/predmety/${result.slug}`
    case 'events':
      return `/${locale}/archive/udalosti/${result.slug}`
  }
}

function highlightMatches(text: string, query: string): React.ReactNode[] {
  if (!query || !text) return [text]

  const lowerText = text.toLowerCase()
  const lowerQuery = query.toLowerCase()
  const parts: React.ReactNode[] = []
  let lastIndex = 0

  let index = lowerText.indexOf(lowerQuery, lastIndex)
  while (index !== -1) {
    if (index > lastIndex) {
      parts.push(text.substring(lastIndex, index))
    }
    parts.push(
      <mark key={index} className="bg-yellow text-dark">
        {text.substring(index, index + query.length)}
      </mark>,
    )
    lastIndex = index + query.length
    index = lowerText.indexOf(lowerQuery, lastIndex)
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex))
  }

  return parts
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  locale,
  searchLabel = 'Hľadať',
}) => {
  const t = useUiTranslations()
  const labels = {
    pages: t.searchGroupPages || 'Stránky',
    contacts: t.searchGroupContacts || 'Kontakt',
    articles: t.searchGroupArticles || 'Články',
    events: t.searchGroupEvents || 'Udalosti',
    subjects: t.searchGroupSubjects || 'Predmety',
  }
  const emailPrefix = t.searchEmailPrefix || 'Email: '
  const phonePrefix = t.searchPhonePrefix || 'Tel.č.: '
  const noResultsMsg = t.searchNoResults || 'Žiadne výsledky.'
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const debouncedQuery = useDebounce(query, 200)
  const dialogRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      // Remember who opened the overlay so we can restore focus on close
      openerRef.current = document.activeElement as HTMLElement | null
      const timer = setTimeout(() => inputRef.current?.focus(), 50)
      return () => clearTimeout(timer)
    } else {
      setQuery('')
      setResults(null)
      // Restore focus to the opener (header search button)
      openerRef.current?.focus?.()
      openerRef.current = null
    }
  }, [isOpen])

  // Fetch default results on open
  useEffect(() => {
    if (!isOpen) return
    const controller = new AbortController()
    setLoading(true)
    fetch(`/api/search?locale=${locale}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data: SearchResponse) => {
        setResults(data)
        setLoading(false)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setLoading(false)
      })
    return () => controller.abort()
  }, [isOpen, locale])

  // Fetch on query change
  useEffect(() => {
    if (!debouncedQuery || debouncedQuery.length < 2) {
      if (isOpen && debouncedQuery === '') {
        const controller = new AbortController()
        setLoading(true)
        fetch(`/api/search?locale=${locale}`, { signal: controller.signal })
          .then((res) => res.json())
          .then((data: SearchResponse) => {
            setResults(data)
            setLoading(false)
          })
          .catch((err) => {
            if (err.name !== 'AbortError') setLoading(false)
          })
        return () => controller.abort()
      }
      return
    }

    const controller = new AbortController()
    setLoading(true)
    fetch(`/api/search?q=${encodeURIComponent(debouncedQuery)}&locale=${locale}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data: SearchResponse) => {
        setResults(data)
        setLoading(false)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setLoading(false)
      })
    return () => controller.abort()
  }, [debouncedQuery, locale, isOpen])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      // Focus trap — keep Tab within the dialog
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    },
    [onClose],
  )

  useEffect(() => {
    if (!isOpen) return
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, handleKeyDown])

  const navigateTo = useCallback(
    (url: string) => {
      onClose()
      window.location.href = url
    },
    [onClose],
  )

  if (!isOpen) return null

  const hasResults =
    results &&
    (results.pages.length > 0 ||
      results.contacts.length > 0 ||
      results.articles.length > 0 ||
      results.events?.length > 0 ||
      results.subjects?.length > 0)
  const isSearching = debouncedQuery && debouncedQuery.length >= 2

  return (
    <div
      ref={dialogRef}
      id="search-panel"
      role="dialog"
      aria-modal="true"
      aria-label={t.searchAriaLabel || searchLabel || 'Search'}
      className="fixed inset-x-0 bottom-0 overflow-y-auto"
      style={{
        top: 'var(--header-height)',
        zIndex: 'var(--z-search-panel)' as string,
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
      }}
    >
      {/* Inner content — 752px max, left-aligned like TUKE */}
      <div
        style={{
          maxWidth: 752,
          marginLeft: 'auto',
          marginRight: 'auto',
          paddingLeft: 20,
          paddingRight: 20,
          paddingTop: 20,
        }}
      >
        {/* Search input */}
        <form
          onSubmit={(e) => e.preventDefault()}
          style={{ display: 'flex', alignItems: 'center', gap: 12, borderBottom: '2px solid rgba(255,255,255,0.4)', paddingBottom: 12, marginBottom: 20 }}
        >
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={searchLabel}
            style={{
              flex: 1,
              fontSize: 24,
              fontWeight: 700,
              background: 'transparent',
              outline: 'none',
              color: 'white',
              border: 'none',
            }}
            aria-label={searchLabel}
          />
          {loading ? (
            <Loader2
              className="animate-spin"
              style={{ width: 24, height: 24, color: 'rgba(255,255,255,0.5)', flexShrink: 0 }}
              aria-hidden="true"
            />
          ) : (
            <SearchIcon
              style={{ width: 24, height: 24, color: 'rgba(255,255,255,0.7)', flexShrink: 0 }}
              aria-hidden="true"
            />
          )}
        </form>

        {/* Results — aria-live announces updates as user types */}
        <div aria-live="polite" aria-busy={loading} aria-atomic="false">
          {hasResults ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
              {results!.pages.length > 0 && (
                <ResultGroup
                  heading={labels.pages}
                  results={results!.pages}
                  query={isSearching ? debouncedQuery : ''}
                  locale={locale}
                  onNavigate={navigateTo}
                />
              )}
              {results!.articles.length > 0 && (
                <ResultGroup
                  heading={labels.articles}
                  results={results!.articles}
                  query={isSearching ? debouncedQuery : ''}
                  locale={locale}
                  onNavigate={navigateTo}
                />
              )}
              {results!.events?.length > 0 && (
                <ResultGroup
                  heading={labels.events}
                  results={results!.events}
                  query={isSearching ? debouncedQuery : ''}
                  locale={locale}
                  onNavigate={navigateTo}
                />
              )}
              {results!.contacts.length > 0 && (
                <ResultGroup
                  heading={labels.contacts}
                  results={results!.contacts}
                  query={isSearching ? debouncedQuery : ''}
                  locale={locale}
                  onNavigate={navigateTo}
                  emailPrefix={emailPrefix}
                  phonePrefix={phonePrefix}
                />
              )}
              {results!.subjects?.length > 0 && (
                <ResultGroup
                  heading={labels.subjects}
                  results={results!.subjects}
                  query={isSearching ? debouncedQuery : ''}
                  locale={locale}
                  onNavigate={navigateTo}
                />
              )}
            </div>
          ) : (
            !loading &&
            isSearching && (
              <p style={{ color: 'rgba(255,255,255,0.6)', padding: '32px 0' }}>
                {noResultsMsg}
              </p>
            )
          )}
        </div>

        {/* Bottom spacing */}
        <div style={{ height: 48 }} />
      </div>
    </div>
  )
}

function ResultGroup({
  heading,
  results,
  query,
  locale,
  onNavigate,
  emailPrefix = 'Email: ',
  phonePrefix = 'Tel.č.: ',
}: {
  heading: string
  results: SearchResult[]
  query: string
  locale: string
  onNavigate: (url: string) => void
  emailPrefix?: string
  phonePrefix?: string
}) {
  return (
    <section aria-label={heading}>
      <h2 style={{ fontSize: 16, fontWeight: 700, color: 'white', marginBottom: 10 }}>
        {heading}
      </h2>
      <ol style={{ paddingLeft: 20, listStyle: 'none', margin: 0 }}>
        {results.map((result, index) => {
          const url = getResultUrl(result, locale)
          return (
            <li key={`${result.collection}-${result.id}`} style={{ marginBottom: 16 }}>
              <button
                type="button"
                onClick={() => onNavigate(url)}
                style={{
                  display: 'flex',
                  gap: 8,
                  alignItems: 'flex-start',
                  textAlign: 'left',
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: 'inherit',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.7')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                <span
                  style={{
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: 16,
                    flexShrink: 0,
                    marginTop: 2,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {index + 1}.
                </span>
                <div style={{ minWidth: 0 }}>
                  <span style={{ fontWeight: 700, fontSize: 16, color: 'white', display: 'block' }}>
                    {query ? highlightMatches(result.title, query) : result.title}
                  </span>

                  {/* Contacts: email + phone */}
                  {result.collection === 'contacts' && (
                    <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
                      {result.email && (
                        <div>
                          {emailPrefix}{query ? highlightMatches(result.email, query) : result.email}
                        </div>
                      )}
                      {result.phone && (
                        <div>
                          {phonePrefix}{query ? highlightMatches(result.phone, query) : result.phone}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Pages & Articles: excerpt */}
                  {result.collection !== 'contacts' && result.excerpt && (
                    <p
                      style={{
                        fontSize: 14,
                        color: 'rgba(255,255,255,0.7)',
                        marginTop: 4,
                        lineHeight: 1.6,
                        margin: '4px 0 0 0',
                      }}
                    >
                      {query ? highlightMatches(result.excerpt, query) : result.excerpt}
                    </p>
                  )}
                </div>
              </button>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
