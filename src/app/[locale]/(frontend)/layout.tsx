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
import type { UiTranslation } from '@/payload-types'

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

  return (
    <html
      className={cn(onest.variable, GeistMono.variable)}
      lang={currentLocale}
      // suppressHydrationWarning
    >
      <head>
        {/*<InitTheme />*/}
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <Providers locale={currentLocale}>
          {/*<AdminBar adminBarProps={{ preview: isEnabled }} />*/}
          <Header locale={currentLocale} />
          {children}
          <Footer locale={currentLocale} />
          <CookieConsent translations={t} />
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
