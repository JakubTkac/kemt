'use client'

import React, { useState, useEffect, useCallback } from 'react'

interface CookieConsentTranslations {
  cookieTitle?: string | null
  cookieDescription?: string | null
  cookiePreferences?: string | null
  cookieDecline?: string | null
  cookieAcceptAll?: string | null
  cookieSave?: string | null
  cookieEssentialTitle?: string | null
  cookieEssentialDescription?: string | null
  cookieAnalyticsTitle?: string | null
  cookieAnalyticsDescription?: string | null
  cookieMarketingTitle?: string | null
  cookieMarketingDescription?: string | null
}

interface CookieConsentProps {
  translations: CookieConsentTranslations
}

interface CookiePreferences {
  essential: boolean
  analytics: boolean
  marketing: boolean
}

const COOKIE_NAME = 'cookie-consent'
const COOKIE_MAX_AGE = 365 * 24 * 60 * 60 // 1 year

function getCookieConsent(): CookiePreferences | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]*)`))
  if (!match) return null
  try {
    return JSON.parse(decodeURIComponent(match[1]))
  } catch {
    return null
  }
}

function setCookieConsent(prefs: CookiePreferences) {
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(prefs))};path=/;max-age=${COOKIE_MAX_AGE};SameSite=Lax`
}

export const CookieConsent: React.FC<CookieConsentProps> = ({ translations: t }) => {
  const [visible, setVisible] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [prefs, setPrefs] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    marketing: false,
  })

  useEffect(() => {
    const existing = getCookieConsent()
    if (!existing) {
      setVisible(true)
    }
  }, [])

  const handleAcceptAll = useCallback(() => {
    const allAccepted = { essential: true, analytics: true, marketing: true }
    setCookieConsent(allAccepted)
    setVisible(false)
  }, [])

  const handleDecline = useCallback(() => {
    const essentialOnly = { essential: true, analytics: false, marketing: false }
    setCookieConsent(essentialOnly)
    setVisible(false)
  }, [])

  const handleSave = useCallback(() => {
    setCookieConsent(prefs)
    setVisible(false)
  }, [prefs])

  if (!visible) return null

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[9999] bg-[#111] text-white"
      role="dialog"
      aria-label={t.cookieTitle || 'Cookie consent'}
    >
      <div className="container mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Title */}
        <h2 className="text-lg font-semibold text-primary mb-2">
          {t.cookieTitle || 'Táto webová stránka používa cookies'}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-300 mb-4 max-w-4xl leading-relaxed">
          {t.cookieDescription}
        </p>

        {/* Preferences panel */}
        {showPreferences && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {/* Essential — always on */}
            <label className="flex items-start gap-3 cursor-default">
              <input
                type="checkbox"
                checked
                disabled
                className="mt-1 accent-primary h-4 w-4"
              />
              <div>
                <span className="font-semibold text-sm block">
                  {t.cookieEssentialTitle || 'Nevyhnutné'}
                </span>
                <span className="text-xs text-gray-400 leading-snug block mt-1">
                  {t.cookieEssentialDescription}
                </span>
              </div>
            </label>

            {/* Analytics */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={prefs.analytics}
                onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
                className="mt-1 accent-primary h-4 w-4 cursor-pointer"
              />
              <div>
                <span className="font-semibold text-sm block">
                  {t.cookieAnalyticsTitle || 'Analytické'}
                </span>
                <span className="text-xs text-gray-400 leading-snug block mt-1">
                  {t.cookieAnalyticsDescription}
                </span>
              </div>
            </label>

            {/* Marketing */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={prefs.marketing}
                onChange={(e) => setPrefs((p) => ({ ...p, marketing: e.target.checked }))}
                className="mt-1 accent-primary h-4 w-4 cursor-pointer"
              />
              <div>
                <span className="font-semibold text-sm block">
                  {t.cookieMarketingTitle || 'Marketingové'}
                </span>
                <span className="text-xs text-gray-400 leading-snug block mt-1">
                  {t.cookieMarketingDescription}
                </span>
              </div>
            </label>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {showPreferences ? (
            <button
              onClick={handleSave}
              className="text-sm underline underline-offset-2 text-white hover:text-primary transition-colors"
            >
              {t.cookieSave || 'Uložiť nastavenia cookies'}
            </button>
          ) : (
            <button
              onClick={() => setShowPreferences(true)}
              className="text-sm underline underline-offset-2 text-white hover:text-primary transition-colors"
            >
              {t.cookiePreferences || 'Nastavenia cookies'}
            </button>
          )}

          <div className="ml-auto flex items-center gap-3">
            <button
              onClick={handleDecline}
              className="px-5 py-2.5 text-sm font-medium border border-gray-500 text-white hover:border-white transition-colors"
            >
              {t.cookieDecline || 'Odmietnuť'}
            </button>
            <button
              onClick={handleAcceptAll}
              className="px-5 py-2.5 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {t.cookieAcceptAll || 'Prijať všetky cookies'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
