'use client'

import React, { useEffect, useState } from 'react'
import Script from 'next/script'

interface GoogleAnalyticsProps {
  gaId?: string | null
}

function getConsentCookie(): { analytics: boolean } | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie.match(/(?:^|; )cookie-consent=([^;]*)/)
  if (!match) return null
  try {
    return JSON.parse(decodeURIComponent(match[1]))
  } catch {
    return null
  }
}

export const GoogleAnalytics: React.FC<GoogleAnalyticsProps> = ({ gaId }) => {
  const [allowed, setAllowed] = useState(false)

  useEffect(() => {
    const check = () => {
      const consent = getConsentCookie()
      setAllowed(!!consent?.analytics)
    }
    check()

    // Listen for consent changes instead of polling
    const handleConsentChange = () => check()
    window.addEventListener('cookie-consent-change', handleConsentChange)
    return () => window.removeEventListener('cookie-consent-change', handleConsentChange)
  }, [])

  if (!gaId || !allowed) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaId}');
        `}
      </Script>
    </>
  )
}
