'use client'

import React from 'react'
import dynamic from 'next/dynamic'
import type { Locale } from '@/i18n/config'
import { CookieConsent, type CookieConsentTranslations } from '@/components/CookieConsent'
const LocaleFallbackToast = dynamic(
  () => import('@/components/LocaleFallbackToast').then((m) => m.LocaleFallbackToast),
  { ssr: false },
)
const GoogleAnalytics = dynamic(
  () => import('@/components/GoogleAnalytics').then((m) => m.GoogleAnalytics),
  { ssr: false },
)

interface ClientEnhancementsProps {
  cookieTranslations: CookieConsentTranslations
  fallbackMessages: Record<Locale, string>
  fallbackCloseLabels: Record<Locale, string>
  gaId?: string | null
}

export function ClientEnhancements({
  cookieTranslations,
  fallbackMessages,
  fallbackCloseLabels,
  gaId,
}: ClientEnhancementsProps) {
  return (
    <>
      <LocaleFallbackToast messages={fallbackMessages} closeLabels={fallbackCloseLabels} />
      <CookieConsent translations={cookieTranslations} />
      <GoogleAnalytics gaId={gaId} />
    </>
  )
}
