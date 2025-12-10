'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import Image from 'next/image'
import type { Header, Media } from '@/payload-types'
import { ExternalLink, Search, Globe, Menu, ChevronDown, X } from 'lucide-react'
import { Menu as MenuPanel } from './Menu'
import { locales } from '@/i18n/config'
import { useLivePreview } from '@payloadcms/live-preview-react'

interface HeaderClientProps {
  data: Header
  locale: string
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data: initialData, locale }) => {
  const { data } = useLivePreview<Header>({
    initialData,
    serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
    depth: 2,
  })

  const [menuOpen, setMenuOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  const desktopLogo = data?.logo?.desktop as Media | undefined
  const mobileLogo = data?.logo?.mobile as Media | undefined

  const switchLocale = (newLocale: string) => {
    document.cookie = `locale=${newLocale};path=/;max-age=31536000`
    window.location.reload()
  }

  const currentLocale = locales.find((l) => l === locale) || locales[0]

  return (
    <>
      <header className="bg-[#E4A800] sticky top-0 z-50">
        <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            {desktopLogo?.url && (
              <div className="hidden md:block w-12 h-12 relative">
                <Image
                  src={desktopLogo.url}
                  alt={desktopLogo.alt || 'Logo'}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            )}
            {mobileLogo?.url && (
              <div className="md:hidden w-12 h-12 relative">
                <Image
                  src={mobileLogo.url}
                  alt={mobileLogo.alt || 'Logo'}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            )}
            <span className="hidden lg:block font-medium text-black">{data?.logo?.textFull}</span>
            <span className="lg:hidden font-medium text-black">{data?.logo?.textShort}</span>
          </Link>

          {/* Nav Items */}
          <div className="flex items-center gap-1">
            {/* Study Link */}
            {data?.studyLink?.url && (
              <>
                <Link
                  href={data.studyLink.url}
                  className="hidden md:flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-black hover:bg-black/10 rounded transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{data.studyLink.label}</span>
                </Link>
                <Link
                  href={data.studyLink.url}
                  className="md:hidden flex items-center justify-center w-10 h-10 text-black hover:bg-black/10 rounded transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={data.studyLink.label || 'External link'}
                >
                  <ExternalLink className="w-5 h-5" />
                </Link>
              </>
            )}

            {/* Search */}
            <Link
              href="/search"
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-black hover:bg-black/10 rounded transition-colors"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline">{data?.searchLabel || 'Hľadať'}</span>
            </Link>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-black hover:bg-black/10 rounded transition-colors"
                aria-label="Zmeniť jazyk"
              >
                <Globe className="w-4 h-4" />
                <span className="hidden md:inline">{currentLocale.toUpperCase()}</span>
                <ChevronDown className="w-3 h-3 hidden md:block" />
              </button>

              {langOpen && (
                <div className="absolute top-full right-0 mt-1 bg-white rounded shadow-lg py-1 min-w-[80px]">
                  {locales.map((lang) => (
                    <button
                      key={lang}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                        lang === locale ? 'font-bold text-[#E4A800]' : 'text-black'
                      }`}
                      onClick={() => {
                        switchLocale(lang)
                        setLangOpen(false)
                      }}
                    >
                      {lang.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Menu / Close Button */}
            {menuOpen ? (
              <button
                onClick={() => setMenuOpen(false)}
                className="relative z-[90] flex items-center gap-2 px-4 py-2 bg-white rounded text-black font-medium hover:bg-gray-100 transition-all duration-200"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
                <span className="hidden md:inline">{data?.closeMenuLabel || 'Close menu'}</span>
              </button>
            ) : (
              <button
                onClick={() => setMenuOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-black hover:bg-black/10 rounded transition-colors"
                aria-label="Menu"
              >
                <Menu className="w-5 h-5" />
                <span className="hidden md:inline">{data?.menuLabel || 'Menu'}</span>
              </button>
            )}
          </div>
        </nav>
      </header>

      {/* Menu Panel */}
      <MenuPanel data={data} isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
