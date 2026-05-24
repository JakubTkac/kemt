'use client'

import Link from 'next/link'
import React, { useState, useEffect } from 'react'
import type { Header, Media as MediaType, SideNavigation } from '@/payload-types'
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
  navigation: SideNavigation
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

  // only trust live-preview data inside an admin iframe
  const [inPreviewFrame, setInPreviewFrame] = useState(false)
  useEffect(() => {
    setInPreviewFrame(typeof window !== 'undefined' && window.self !== window.top)
  }, [])
  const data = inPreviewFrame ? liveData : initialData
  const ui = useUiTranslations()

  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const desktopLogoRaw = data?.logo?.desktop
  const desktopLogo =
    typeof desktopLogoRaw === 'object' && desktopLogoRaw !== null
      ? (desktopLogoRaw as MediaType)
      : null
  const mobileLogoRaw = data?.logo?.mobile
  const mobileLogo =
    typeof mobileLogoRaw === 'object' && mobileLogoRaw !== null
      ? (mobileLogoRaw as MediaType)
      : null
  const desktopLogoAspect =
    desktopLogo?.width && desktopLogo?.height ? desktopLogo.width / desktopLogo.height : 1
  const mobileLogoAspect =
    mobileLogo?.width && mobileLogo?.height ? mobileLogo.width / mobileLogo.height : 1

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

    const alternateLink = document.querySelector(`link[rel="alternate"][hreflang="${newLocale}"]`)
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
      <header className="relative bg-primary" style={{ zIndex: 'var(--z-header)' as string }}>
        {menuOpen && !searchOpen && (
          <div className="absolute inset-0 bg-black/40 z-[1]" aria-hidden="true" />
        )}
        <div className="container mx-auto px-4">
          <nav
            aria-label={ui.mainMenuAriaLabel || 'Main navigation'}
            className="flex items-center justify-between gap-header-item-gap"
            style={{ height: 'var(--header-height)' }}
          >
            <Link
              href="/"
              aria-label={ui.homeAriaLabel || 'Home'}
              className="flex items-center gap-header-item-gap rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
            >
              {desktopLogo?.url && (
                <div
                  className="relative hidden h-header-logo shrink-0 md:block"
                  style={{ aspectRatio: desktopLogoAspect }}
                >
                  <Media
                    resource={desktopLogo}
                    imgClassName="object-contain object-left"
                    fill
                    size="76px"
                    priority
                  />
                </div>
              )}
              {mobileLogo?.url && (
                <div
                  className="relative h-header-logo shrink-0 md:hidden"
                  style={{ aspectRatio: mobileLogoAspect }}
                >
                  <Media
                    resource={mobileLogo}
                    imgClassName="object-contain object-left"
                    fill
                    size="76px"
                    priority
                  />
                </div>
              )}
              {data?.logo?.textFull && (
                <span className="hidden text-header-text font-medium text-primary-foreground lg:block">
                  {data.logo.textFull}
                </span>
              )}
              {data?.logo?.textShort && (
                <span className="hidden text-header-text font-medium text-primary-foreground sm:block lg:hidden">
                  {data.logo.textShort}
                </span>
              )}
            </Link>

            <div className="flex items-center gap-header-item-gap">
              {(() => {
                const href = resolveCMSLink(data?.studyLink, locale)
                if (!href) return null
                const label = data?.studyLink?.label
                const newTab = data?.studyLink?.newTab ?? data?.studyLink?.type === 'custom'
                const newTabProps = newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
                const externalAria = newTab ? ui.externalLinkAriaLabel || '(opens in new tab)' : ''
                return (
                  <>
                    <a
                      href={href}
                      className="hidden items-center gap-header-item-gap rounded px-3 py-2 text-header-text font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary md:flex"
                      {...newTabProps}
                    >
                      <ExternalLink className="size-icon" aria-hidden="true" />
                      <span className="hidden xl:inline">{label}</span>
                      {newTab && <VisuallyHidden.Root>{externalAria}</VisuallyHidden.Root>}
                    </a>
                    <a
                      href={href}
                      className="flex h-10 w-10 items-center justify-center rounded text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary md:hidden"
                      {...newTabProps}
                      aria-label={`${label || ''}${newTab ? ' ' + externalAria : ''}`.trim()}
                    >
                      <ExternalLink className="size-icon" aria-hidden="true" />
                    </a>
                  </>
                )
              })()}

              <DropdownMenu.Root>
                <DropdownMenu.Trigger
                  className="flex items-center gap-header-item-gap rounded px-3 py-2 text-header-text font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  aria-label={ui.changeLanguageAriaLabel || 'Change language'}
                >
                  <Globe className="size-icon" aria-hidden="true" />
                  <span className="hidden xl:inline">{currentLocale.toUpperCase()}</span>
                  <ChevronDown className="hidden size-icon md:block" aria-hidden="true" />
                </DropdownMenu.Trigger>

                <DropdownMenu.Portal>
                  <DropdownMenu.Content
                    className="min-w-element bg-surface text-surface-foreground rounded border border-border shadow-lg overflow-hidden md:min-w-element-xl"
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
                          className={`flex w-full cursor-pointer items-center justify-between gap-header-item-gap px-px py-py-sm text-block-base outline-none transition-colors md:py-py ${
                            isActive
                              ? 'bg-primary text-primary-foreground font-semibold'
                              : 'text-surface-foreground hover:bg-secondary focus:bg-secondary'
                          }`}
                          onSelect={() => switchLocale(lang)}
                        >
                          <span>{lang.toUpperCase()}</span>
                          {isActive && <Check className="size-icon-sm" aria-hidden="true" />}
                        </DropdownMenu.Item>
                      )
                    })}
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>

              <button
                onClick={() => {
                  if (searchOpen) {
                    setSearchOpen(false)
                  } else {
                    setMenuOpen(false)
                    setSearchOpen(true)
                  }
                }}
                className={`relative z-[2] flex items-center gap-header-item-gap rounded px-3 py-2 text-header-text font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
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
                    <X className="size-icon" aria-hidden="true" />
                    <span className="hidden xl:inline">
                      {data?.closeSearchLabel || 'Zatvoriť vyhľadávanie'}
                    </span>
                  </>
                ) : (
                  <>
                    <Search className="size-icon" aria-hidden="true" />
                    <span className="hidden xl:inline">{data?.searchLabel || 'Hľadať'}</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  if (menuOpen) {
                    setMenuOpen(false)
                  } else {
                    setSearchOpen(false)
                    setMenuOpen(true)
                  }
                }}
                className={`relative z-[2] flex items-center gap-header-item-gap rounded px-4 py-2 text-header-text font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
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
                    <X className="size-icon" aria-hidden="true" />
                    <span className="hidden xl:inline">{data?.closeMenuLabel || 'Close menu'}</span>
                  </>
                ) : (
                  <>
                    <MenuIcon className="size-icon" aria-hidden="true" />
                    <span className="hidden xl:inline">{data?.menuLabel || 'Menu'}</span>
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
