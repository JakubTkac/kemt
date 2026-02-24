'use client'

import Link from 'next/link'
import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import type { Header, MainNavigation, Media } from '@/payload-types'
import { ExternalLink, Search, Globe, Menu as MenuIcon, ChevronDown, X } from 'lucide-react'
import { Menu as MenuPanel } from './Menu'
import { locales } from '@/i18n/config'
import { useLivePreview } from '@payloadcms/live-preview-react'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import * as VisuallyHidden from '@radix-ui/react-visually-hidden'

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
  const { data } = useLivePreview<Header>({
    initialData,
    serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
    depth: 2,
  })

  const [menuOpen, setMenuOpen] = useState(false)

  const desktopLogo = data?.logo?.desktop as Media | undefined
  const mobileLogo = data?.logo?.mobile as Media | undefined

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const switchLocale = (newLocale: string) => {
    document.cookie = `locale=${newLocale};path=/;max-age=31536000`

    // Try hreflang alternate link for correct localized slug
    const alternateLink = document.querySelector(
      `link[rel="alternate"][hreflang="${newLocale}"]`,
    )
    if (alternateLink) {
      const href = alternateLink.getAttribute('href')
      if (href) {
        try {
          const url = new URL(href)
          window.location.href = url.pathname
        } catch {
          window.location.href = href
        }
        return
      }
    }

    // Fallback: naive locale prefix swap
    const path = window.location.pathname
    const currentPrefix = `/${locale}`
    const newPath = path.startsWith(currentPrefix)
      ? `/${newLocale}${path.slice(currentPrefix.length)}`
      : `/${newLocale}${path}`
    window.location.href = newPath
  }

  const currentLocale = locales.find((l) => l === locale) || locales[0]

  return (
    <>
      <header className="bg-primary sticky top-0" style={{ zIndex: 'var(--z-header)' as string }}>
        {/* Darken header when menu is open */}
        {menuOpen && (
          <div className="absolute inset-0 bg-black/40 z-[1]" aria-hidden="true" />
        )}
        <nav
          aria-label="Main navigation"
          className="container mx-auto px-4 flex items-center justify-between"
          style={{ height: 'var(--header-height)' }}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
          >
            {desktopLogo?.url && (
              <div className="hidden md:block w-10 h-10 relative">
                <Image
                  src={desktopLogo.url}
                  alt={desktopLogo.alt || ''}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            )}
            {mobileLogo?.url && (
              <div className="md:hidden w-10 h-10 relative">
                <Image
                  src={mobileLogo.url}
                  alt={mobileLogo.alt || ''}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            )}
            <span className="hidden lg:block font-medium text-primary-foreground">
              {data?.logo?.textFull}
            </span>
            <span className="lg:hidden font-medium text-primary-foreground">
              {data?.logo?.textShort}
            </span>
          </Link>

          {/* Nav Items */}
          <div className="flex items-center gap-1">
            {/* Study Link */}
            {data?.studyLink?.url && (
              <>
                <a
                  href={data.studyLink.url}
                  className="hidden md:flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>{data.studyLink.label}</span>
                  <VisuallyHidden.Root>(opens in new tab)</VisuallyHidden.Root>
                </a>
                <a
                  href={data.studyLink.url}
                  className="md:hidden flex items-center justify-center w-10 h-10 text-primary-foreground hover:bg-primary-foreground/10 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${data.studyLink.label || 'External link'} (opens in new tab)`}
                >
                  <ExternalLink className="w-5 h-5" aria-hidden="true" />
                </a>
              </>
            )}

            {/* Search */}
            <Link
              href="/search"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              aria-label={data?.searchLabel || 'Hľadať'}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              <span className="hidden md:inline">{data?.searchLabel || 'Hľadať'}</span>
            </Link>

            {/* Language Switcher */}
            <DropdownMenu.Root>
              <DropdownMenu.Trigger
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                aria-label="Change language"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span className="hidden md:inline">{currentLocale.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3 hidden md:block" aria-hidden="true" />
              </DropdownMenu.Trigger>

              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  className="bg-surface text-surface-foreground rounded shadow-lg py-1 min-w-[80px]"
                  style={{ zIndex: 'var(--z-dropdown)' as string }}
                  sideOffset={4}
                  align="end"
                >
                  {locales.map((lang) => (
                    <DropdownMenu.Item
                      key={lang}
                      className={`block w-full text-left px-4 py-2 text-sm cursor-pointer outline-none hover:bg-secondary focus:bg-secondary ${
                        lang === locale ? 'font-bold text-primary' : 'text-surface-foreground'
                      }`}
                      onSelect={() => switchLocale(lang)}
                    >
                      {lang.toUpperCase()}
                    </DropdownMenu.Item>
                  ))}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>

            {/* Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`relative z-[2] flex items-center gap-2 px-4 py-2 text-sm font-medium rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
                menuOpen
                  ? 'bg-surface text-surface-foreground hover:bg-secondary shadow-sm'
                  : 'text-primary-foreground hover:bg-primary-foreground/10'
              }`}
              aria-expanded={menuOpen}
              aria-controls="main-menu-panel"
              aria-label={
                menuOpen ? data?.closeMenuLabel || 'Close menu' : data?.menuLabel || 'Menu'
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
      </header>

      <MenuPanel
        data={data}
        navigation={navigation}
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </>
  )
}
