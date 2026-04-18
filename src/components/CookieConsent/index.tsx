'use client'

import React, { useState, useEffect, useCallback } from 'react'

export interface CookieConsentTranslations {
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
  const secure = window.location.protocol === 'https:' ? ';Secure' : ''
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(prefs))};path=/;max-age=${COOKIE_MAX_AGE};SameSite=Lax${secure}`
  window.dispatchEvent(new Event('cookie-consent-change'))
}

// Global event to reopen the cookie banner from anywhere (e.g. footer link)
const REOPEN_EVENT = 'cookie-consent-reopen'

export function reopenCookieConsent() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(REOPEN_EVENT))
  }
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
    } else {
      setPrefs(existing)
    }

    const handleReopen = () => {
      const current = getCookieConsent()
      if (current) setPrefs(current)
      setShowPreferences(false)
      setVisible(true)
    }
    window.addEventListener(REOPEN_EVENT, handleReopen)
    return () => window.removeEventListener(REOPEN_EVENT, handleReopen)
  }, [])

  const handleAcceptAll = useCallback(() => {
    const allAccepted = { essential: true, analytics: true, marketing: true }
    setCookieConsent(allAccepted)
    setPrefs(allAccepted)
    setVisible(false)
  }, [])

  const handleDecline = useCallback(() => {
    const essentialOnly = { essential: true, analytics: false, marketing: false }
    setCookieConsent(essentialOnly)
    setPrefs(essentialOnly)
    setVisible(false)
  }, [])

  const handleSave = useCallback(() => {
    setCookieConsent(prefs)
    setVisible(false)
  }, [prefs])

  if (!visible) return null

  const titleId = 'cookie-consent-title'
  const descriptionId = 'cookie-consent-description'
  const CheckIcon = () => (
    <svg className="w-5 h-5 mt-0.5 shrink-0 text-primary" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  )

  const EmptyCheck = () => (
    <div className="w-5 h-5 mt-0.5 shrink-0 border-2 border-gray-500 rounded-sm" />
  )

  return (
    <div
      className="fixed bottom-0 left-1/2 -translate-x-1/2 z-[9999] w-full max-w-[1017px] mb-2 sm:mb-4 px-2 sm:px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <div className="bg-foreground text-background px-4 py-4 sm:px-8 sm:py-6 lg:px-14 xl:px-20 shadow-2xl">
        <h2 id={titleId} className="sr-only">
          {t.cookieTitle || 'Cookie consent'}
        </h2>
        <p id={descriptionId} className="text-[13px] leading-[18px] sm:text-[16px] sm:leading-[24px] text-background mb-3 sm:mb-4 text-left">
          {t.cookieDescription ||
            'Používame cookies, ktoré pomáhajú webovej stránke fungovať, a tiež na sledovanie, ako s ňou interagujete. Cookies použijeme iba v prípade, že s tým súhlasíte kliknutím na "Prijať všetky cookies". Môžete si tiež nastaviť individuálne preferencie cookies.'}
        </p>

        {showPreferences && (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-3 sm:my-4 mx-0 p-0 list-none">
            <li className="flex items-start gap-2 sm:gap-3 cursor-default">
              <CheckIcon />
              <div>
                <span className="font-semibold text-[12px] sm:text-[14px] block text-background">
                  {t.cookieEssentialTitle || 'Nevyhnutné'}
                </span>
                <span className="text-[12px] sm:text-[14px] font-extralight leading-snug text-background block mt-0.5 sm:mt-1">
                  {t.cookieEssentialDescription}
                </span>
              </div>
            </li>

            <li>
              <button
                type="button"
                className="flex w-full items-start gap-2 sm:gap-3 rounded text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => setPrefs((p) => ({ ...p, analytics: !p.analytics }))}
                aria-pressed={prefs.analytics}
              >
                {prefs.analytics ? <CheckIcon /> : <EmptyCheck />}
                <div>
                  <span className="font-semibold text-[12px] sm:text-[14px] block text-background">
                    {t.cookieAnalyticsTitle || 'Analytické'}
                  </span>
                  <span className="text-[12px] sm:text-[14px] font-extralight leading-snug text-background block mt-0.5 sm:mt-1">
                    {t.cookieAnalyticsDescription}
                  </span>
                </div>
              </button>
            </li>

            <li>
              <button
                type="button"
                className="flex w-full items-start gap-2 sm:gap-3 rounded text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => setPrefs((p) => ({ ...p, marketing: !p.marketing }))}
                aria-pressed={prefs.marketing}
              >
                {prefs.marketing ? <CheckIcon /> : <EmptyCheck />}
                <div>
                  <span className="font-semibold text-[12px] sm:text-[14px] block text-background">
                    {t.cookieMarketingTitle || 'Marketingové'}
                  </span>
                  <span className="text-[12px] sm:text-[14px] font-extralight leading-snug text-background block mt-0.5 sm:mt-1">
                    {t.cookieMarketingDescription}
                  </span>
                </div>
              </button>
            </li>
          </ul>
        )}

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={showPreferences ? handleSave : () => setShowPreferences(true)}
            className="text-[13px] sm:text-[16px] underline underline-offset-2 text-background hover:text-primary transition-colors"
          >
            {showPreferences
              ? (t.cookieSave || 'Uložiť nastavenia cookies')
              : (t.cookiePreferences || 'Nastavenia cookies')}
          </button>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={handleDecline}
              className="px-3 py-2 sm:px-5 sm:py-3 text-[13px] sm:text-[16px] font-medium bg-primary text-primary-foreground hover:bg-primary/80 transition-colors"
            >
              {t.cookieDecline || 'Odmietnuť'}
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="px-3 py-2 sm:px-5 sm:py-3 text-[13px] sm:text-[16px] font-medium bg-primary text-primary-foreground hover:bg-primary/80 transition-colors"
            >
              {t.cookieAcceptAll || 'Prijať všetky cookies'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
