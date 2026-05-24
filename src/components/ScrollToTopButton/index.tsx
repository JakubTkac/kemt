'use client'

import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import type { Locale } from '@/i18n/config'

interface ScrollToTopButtonProps {
  locale: Locale
}

export function ScrollToTopButton({ locale }: ScrollToTopButtonProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.75)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const label = locale === 'sk' ? 'Spat na zaciatok stranky' : 'Back to top'

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-sp-sm left-sp-sm flex h-scroll-top-mobile w-scroll-top-mobile items-center justify-center bg-primary text-primary-foreground shadow-lg transition-all duration-200 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 md:bottom-sp-lg md:left-sp-lg md:h-element-xs md:w-element-xs ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-sp-sm opacity-0'
      }`}
      style={{ zIndex: 'var(--z-dropdown)' as string }}
    >
      <ArrowUp className="size-icon md:size-icon" aria-hidden="true" />
    </button>
  )
}
