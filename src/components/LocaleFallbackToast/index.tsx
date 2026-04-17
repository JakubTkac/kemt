'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { X } from 'lucide-react'
import { locales, type Locale } from '@/i18n/config'

interface LocaleFallbackToastProps {
  /** Message text per locale — picked based on `?localeFallback=<locale>` URL param. */
  messages: Record<Locale, string>
  /** Close button aria-label per locale. */
  closeLabels: Record<Locale, string>
}

const isLocale = (v: string | null): v is Locale =>
  v != null && (locales as readonly string[]).includes(v)

function LocaleFallbackToastInner({ messages, closeLabels }: LocaleFallbackToastProps) {
  const searchParams = useSearchParams()
  const [requestedLocale, setRequestedLocale] = useState<Locale | null>(null)

  useEffect(() => {
    const param = searchParams.get('localeFallback')
    if (!isLocale(param)) return

    setRequestedLocale(param)

    const url = new URL(window.location.href)
    url.searchParams.delete('localeFallback')
    window.history.replaceState({}, '', url.pathname + url.search)

    const timer = setTimeout(() => setRequestedLocale(null), 60_000)
    return () => clearTimeout(timer)
  }, [searchParams])

  if (!requestedLocale) return null

  const message = messages[requestedLocale]
  const closeLabel = closeLabels[requestedLocale]

  return (
    <div
      role="status"
      aria-live="polite"
      lang={requestedLocale}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 max-w-lg w-[calc(100%-2rem)] bg-dark-deep text-white border-bw-thick border-primary px-5 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-in slide-in-from-bottom-4 fade-in duration-300"
      style={{ zIndex: 'var(--z-toast)' as string }}
    >
      <p className="text-sm flex-1">{message}</p>
      <button
        onClick={() => setRequestedLocale(null)}
        className="shrink-0 p-1 rounded hover:bg-white/10 transition-colors"
        aria-label={closeLabel}
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  )
}

export function LocaleFallbackToast(props: LocaleFallbackToastProps) {
  return (
    <Suspense fallback={null}>
      <LocaleFallbackToastInner {...props} />
    </Suspense>
  )
}
