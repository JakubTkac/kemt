import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { Onest } from 'next/font/google'
import { GeistMono } from 'geist/font/mono'
import React from 'react'

const onest = Onest({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-onest',
  display: 'swap',
})

// import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
// import { InitTheme } from '@/providers/Theme/InitTheme'
// import { ThemeToggle } from '@/components/ThemeToggle'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'
import { type Locale, defaultLocale } from '@/i18n/config'
import { CookieConsent } from '@/components/CookieConsent'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { UiTranslation, WebsiteSetting } from '@/payload-types'
import { GoogleAnalytics } from '@/components/GoogleAnalytics'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

interface LayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: Locale }>
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { isEnabled: _isEnabled } = await draftMode()
  const { locale } = await params
  const currentLocale = locale || defaultLocale

  const uiT = (await getCachedGlobal('ui-translations', 0, currentLocale))() as Promise<UiTranslation>
  const t = await uiT

  const wsPromise = (await getCachedGlobal('website-settings', 0, currentLocale))() as Promise<WebsiteSetting>
  const websiteSettings = await wsPromise
  const gaId = websiteSettings?.googleAnalyticsId

  return (
    <html
      className={cn(onest.variable, GeistMono.variable)}
      lang={currentLocale}
      suppressHydrationWarning
    >
      <head>
        {/*<InitTheme />*/}
        {websiteSettings?.favicon && typeof websiteSettings.favicon === 'object' && websiteSettings.favicon.url ? (
          <link href={websiteSettings.favicon.url} rel="icon" sizes="32x32" />
        ) : (
          <link href="/favicon.ico" rel="icon" sizes="32x32" />
        )}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body>
        <Providers locale={currentLocale}>
          {/*<AdminBar adminBarProps={{ preview: isEnabled }} />*/}
          <Header locale={currentLocale} />
          <main>{children}</main>
          <Footer locale={currentLocale} />
          <CookieConsent translations={t} />
          <GoogleAnalytics gaId={gaId} />
          {/*<ThemeToggle />*/}
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  // twitter: {
  //   card: 'summary_large_image',
  //   creator: '@kemt',
  // },
}
