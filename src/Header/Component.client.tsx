'use client'

import Link from 'next/link'
import React, { useState, useEffect } from 'react'
import type { Header, MainNavigation, Media as MediaType } from '@/payload-types'
import { Media } from '@/components/Media'
import { ExternalLink, Search, Globe, Menu as MenuIcon, ChevronDown, X, Check } from 'lucide-react'
import { Menu as MenuPanel } from './Menu'
import { SearchOverlay } from './SearchOverlay'
import { locales } from '@/i18n/config'
import { useLivePreview } from '@payloadcms/live-preview-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { resolveCMSLink } from '@/utilities/resolveCMSLink'

interface HeaderClientProps {
  data: Header
  navigation: MainNavigation
  locale: string
}

export const HeaderClient: React.FC<HeaderClientProps> = ({
  data: initialData,
  navigation,
  locale,
}) => {
  const { data: liveData } = useLivePreview<Header>({
    initialData,
    serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
    depth: 2,
  })
  // Only trust live-preview data inside an admin iframe. On public pages,
  // @payloadcms/live-preview uses a module-level cache that can be corrupted
  // when multiple useLivePreview instances (Header + Footer) share the cache
  // via unrelated window `message` events — causing data to cross over.
  const [inPreviewFrame, setInPreviewFrame] = useState(false)
  useEffect(() => {
    setInPreviewFrame(typeof window !== 'undefined' && window.self !== window.top)
  }, [])
  const data = inPreviewFrame ? liveData : initialData
  const ui = useUiTranslations()

  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const desktopLogoRaw = data?.logo?.desktop
  const desktopLogo = typeof desktopLogoRaw === 'object' && desktopLogoRaw !== null ? (desktopLogoRaw as MediaType) : null
  const mobileLogoRaw = data?.logo?.mobile
  const mobileLogo = typeof mobileLogoRaw === 'object' && mobileLogoRaw !== null ? (mobileLogoRaw as MediaType) : null

  // Lock body scroll when menu or search is open
  useEffect(() => {
    if (menuOpen || searchOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, searchOpen])

  const switchLocale = (newLocale: string) => {
    document.cookie = `locale=${newLocale};path=/;max-age=31536000`

    const path = window.location.pathname
    const currentSegments = path.split('/').filter(Boolean)

    // Try hreflang alternate link — but validate it matches current page depth
    // (during client-side navigation, stale hreflang from previous pages may linger)
    const alternateLink = document.querySelector(
      `link[rel="alternate"][hreflang="${newLocale}"]`,
    )
    if (alternateLink) {
      const href = alternateLink.getAttribute('href')
      if (href) {
        try {
          const url = new URL(href)
          const altSegments = url.pathname.split('/').filter(Boolean)
          if (altSegments.length === currentSegments.length) {
            window.location.href = url.pathname
            return
          }
        } catch {
          const altSegments = href.split('/').filter(Boolean)
          if (altSegments.length === currentSegments.length) {
            window.location.href = href
            return
          }
        }
      }
    }

    // Smart fallback: swap locale prefix + known localized path segments
    const currentPrefix = `/${locale}`
    let newPath = path.startsWith(currentPrefix)
      ? `/${newLocale}${path.slice(currentPrefix.length)}`
      : `/${newLocale}${path}`

    const skToEn: Record<string, string> = {
      clanky: 'articles',
      kontakty: 'contacts',
      predmety: 'subjects',
      udalosti: 'events',
    }
    const enToSk: Record<string, string> = {
      articles: 'clanky',
      contacts: 'kontakty',
      subjects: 'predmety',
      events: 'udalosti',
    }
    const mapping = newLocale === 'en' ? skToEn : enToSk

    for (const [from, to] of Object.entries(mapping)) {
      newPath = newPath.replace(`/archive/${from}`, `/archive/${to}`)
    }

    window.location.href = newPath
  }

  const currentLocale = locales.find((l) => l === locale) || locales[0]

  return (
    <>
      <header className="bg-primary sticky top-0" style={{ zIndex: 'var(--z-header)' as string }}>
        {/* Darken header when menu is open (not when search is open) */}
        {menuOpen && !searchOpen && (
          <div className="absolute inset-0 bg-black/40 z-[1]" aria-hidden="true" />
        )}
        <div className="px-4 sm:px-8 lg:px-10 xl:px-14 2xl:px-20">
        <nav
          aria-label={ui.mainMenuAriaLabel || 'Main navigation'}
          className="container mx-auto !px-0 flex items-center justify-between gap-2"
          style={{ height: 'var(--header-height)' }}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label={ui.homeAriaLabel || 'Home'}
            className="flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            {desktopLogo?.url && (
              <div className="hidden md:block shrink-0 relative h-14 w-36">
                <Media
                  resource={desktopLogo}
                  imgClassName="object-contain object-left"
                  fill
                  size="200px"
                  priority
                />
              </div>
            )}
            {mobileLogo?.url && (
              // Progressive shrink so logo stays visible even on tiny phones.
              // < 360px: 24×48, 360–640px: 32×80, sm+: 40×112
              <div className="md:hidden shrink-0 relative h-6 w-12 min-[360px]:h-8 min-[360px]:w-20 sm:h-10 sm:w-28">
                <Media
                  resource={mobileLogo}
                  imgClassName="object-contain object-left"
                  fill
                  size="112px"
                  priority
                />
              </div>
            )}
            {data?.logo?.textFull && (
              <span className="hidden lg:block font-medium text-primary-foreground">
                {data.logo.textFull}
              </span>
            )}
            {data?.logo?.textShort && (
              // Hide the text label on the smallest screens so the icon logo alone fits with the button row
              <span className="hidden sm:block lg:hidden font-medium text-primary-foreground">
                {data.logo.textShort}
              </span>
            )}
          </Link>

          {/* Nav Items */}
          <div className="flex items-center gap-1">
            {/* Study Link */}
            {(() => {
              const href = resolveCMSLink(data?.studyLink, locale)
              if (!href) return null
              const label = data?.studyLink?.label
              const newTab = data?.studyLink?.newTab ?? data?.studyLink?.type === 'custom'
              const newTabProps = newTab
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {}
              const externalAria = newTab ? ui.externalLinkAriaLabel || '(opens in new tab)' : ''
              return (
                <>
                  <a
                    href={href}
                    className="hidden md:flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                    {...newTabProps}
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>{label}</span>
                    {newTab && (
                      <VisuallyHidden.Root>{externalAria}</VisuallyHidden.Root>
                    )}
                  </a>
                  <a
                    href={href}
                    className="md:hidden flex items-center justify-center w-10 h-10 text-primary-foreground hover:bg-primary-foreground/10 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                    {...newTabProps}
                    aria-label={`${label || ''}${newTab ? ' ' + externalAria : ''}`.trim()}
                  >
                    <ExternalLink className="w-5 h-5" aria-hidden="true" />
                  </a>
                </>
              )
            })()}

            {/* Language Switcher */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                aria-label={ui.changeLanguageAriaLabel || 'Change language'}
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span className="hidden md:inline">{currentLocale.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3 hidden md:block" aria-hidden="true" />
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  className="bg-surface text-surface-foreground rounded shadow-lg border border-border overflow-hidden min-w-[112px]"
                  style={{ zIndex: 'var(--z-dropdown)' as string }}
                  sideOffset={4}
                  align="end"
                >
                  {locales.map((lang) => {
                    const isActive = lang === locale
                    return (
                      <DropdownMenu.Item
                        key={lang}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between gap-3 w-full px-4 py-2 text-sm cursor-pointer outline-none transition-colors ${
                          isActive
                            ? 'bg-primary text-primary-foreground font-semibold'
                            : 'text-surface-foreground hover:bg-secondary focus:bg-secondary'
                        }`}
                        onSelect={() => switchLocale(lang)}
                      >
                        <span>{lang.toUpperCase()}</span>
                        {isActive && <Check className="w-4 h-4" aria-hidden="true" />}
                      </DropdownMenu.Item>
                    )
                  })}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>

            {/* Search Toggle */}
            <button
              onClick={() => {
                if (searchOpen) {
                  setSearchOpen(false)
                } else {
                  setMenuOpen(false)
                  setSearchOpen(true)
                }
              }}
              className={`relative z-[2] flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
                searchOpen
                  ? 'bg-surface text-surface-foreground hover:bg-secondary shadow-sm'
                  : 'text-primary-foreground hover:bg-primary-foreground/10'
              }`}
              aria-expanded={searchOpen}
              aria-controls="search-panel"
              aria-label={
                searchOpen
                  ? data?.closeSearchLabel || ui.closeAriaLabel || 'Close'
                  : data?.searchLabel || ui.searchAriaLabel || 'Search'
              }
            >
              {searchOpen ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden md:inline">
                    {data?.closeSearchLabel || 'Zatvoriť vyhľadávanie'}
                  </span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden md:inline">{data?.searchLabel || 'Hľadať'}</span>
                </>
              )}
            </button>

            {/* Menu Toggle */}
            <button
              onClick={() => {
                if (menuOpen) {
                  setMenuOpen(false)
                } else {
                  setSearchOpen(false)
                  setMenuOpen(true)
                }
              }}
              className={`relative z-[2] flex items-center gap-2 px-4 py-2 text-sm font-medium rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
                menuOpen
                  ? 'bg-surface text-surface-foreground hover:bg-secondary shadow-sm'
                  : 'text-primary-foreground hover:bg-primary-foreground/10'
              }`}
              aria-expanded={menuOpen}
              aria-controls="main-menu-panel"
              aria-label={
                menuOpen
                  ? data?.closeMenuLabel || ui.closeMenuAriaLabel || 'Close menu'
                  : data?.menuLabel || ui.menuAriaLabel || 'Menu'
              }
            >
              {menuOpen ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden md:inline">{data?.closeMenuLabel || 'Close menu'}</span>
                </>
              ) : (
                <>
                  <MenuIcon className="w-5 h-5" aria-hidden="true" />
                  <span className="hidden md:inline">{data?.menuLabel || 'Menu'}</span>
                </>
              )}
            </button>
          </div>
        </nav>
        </div>
      </header>

      <MenuPanel
        data={data}
        navigation={navigation}
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        locale={locale}
      />

      <SearchOverlay
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        locale={locale}
        searchLabel={data?.searchLabel || 'Hľadať'}
      />
    </>
  )
}
