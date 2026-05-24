'use client'
import React from 'react'
import dynamic from 'next/dynamic'
import type { Locale } from '@/i18n/config'
import type { CookieConsentTranslations } from '@/components/CookieConsent'
const CookieConsent = dynamic(
  () => import('@/components/CookieConsent').then((m) => m.CookieConsent),
  { ssr: false },
)
const LocaleFallbackToast = dynamic(
  () => import('@/components/LocaleFallbackToast').then((m) => m.LocaleFallbackToast),
  { ssr: false },
)
const GoogleAnalytics = dynamic(
  () => import('@/components/GoogleAnalytics').then((m) => m.GoogleAnalytics),
  { ssr: false },
)
const ScrollToTopButton = dynamic(
  () => import('@/components/ScrollToTopButton').then((m) => m.ScrollToTopButton),
  { ssr: false },
)
interface ClientEnhancementsProps {
  locale: Locale
  cookieTranslations: CookieConsentTranslations
  fallbackMessages: Record<Locale, string>
  fallbackCloseLabels: Record<Locale, string>
  gaId?: string | null
}
export function ClientEnhancements({
  locale,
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
      <ScrollToTopButton locale={locale} />
    </>
  )
}
