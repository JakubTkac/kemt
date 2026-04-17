'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams, usePathname } from 'next/navigation'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { X } from 'lucide-react'

function LocaleFallbackToastInner() {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const t = useUiTranslations()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (searchParams.get('localeFallback') === '1') {
      setVisible(true)

      // Clean up URL without triggering navigation
      const url = new URL(window.location.href)
      url.searchParams.delete('localeFallback')
      window.history.replaceState({}, '', url.pathname + url.search)

      const timer = setTimeout(() => setVisible(false), 6000)
      return () => clearTimeout(timer)
    }
  }, [searchParams, pathname])

  if (!visible) return null

  const message = t.localeFallbackMessage || 'This content is not available in the selected language.'

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 max-w-lg w-[calc(100%-2rem)] bg-foreground text-background px-5 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-in slide-in-from-bottom-4 fade-in duration-300"
      style={{ zIndex: 'var(--z-toast)' as string }}
    >
      <p className="text-sm flex-1">{message}</p>
      <button
        onClick={() => setVisible(false)}
        className="shrink-0 p-1 rounded hover:bg-background/20 transition-colors"
        aria-label={t.closeAriaLabel || 'Close'}
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  )
}

export function LocaleFallbackToast() {
  return (
    <Suspense fallback={null}>
      <LocaleFallbackToastInner />
    </Suspense>
  )
}
