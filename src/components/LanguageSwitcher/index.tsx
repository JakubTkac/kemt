'use client'
import { useLocale } from '@/providers/LocaleProvider'
import { useRouter } from 'next/navigation'
import React from 'react'

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLocale()
  const router = useRouter()

  const handleSwitch = (newLocale: 'en' | 'sk') => {
    // Update the client context
    setLocale(newLocale)

    // Update the cookie so server-side code sees the new value
    document.cookie = `locale=${newLocale}; path=/;`

    // Trigger a refresh so that server components re-fetch data using the new locale
    router.refresh()
  }

  return (
    <div className="flex gap-2 items-center">
      {/* Display flag buttons instead of text */}
      <button
        onClick={() => handleSwitch('sk')}
        title="Switch to Slovak"
        className={`p-1 rounded ${locale === 'sk' ? 'ring-2 ring-primary' : ''}`}
      >
        <span role="img" aria-label="Slovak flag" className="text-xl">
          🇸🇰
        </span>
      </button>
      <button
        onClick={() => handleSwitch('en')}
        title="Switch to English"
        className={`p-1 rounded ${locale === 'en' ? 'ring-2 ring-primary' : ''}`}
      >
        <span role="img" aria-label="UK flag" className="text-xl">
          🇬🇧
        </span>
      </button>
    </div>
  )
}
