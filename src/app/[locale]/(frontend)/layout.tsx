import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

// import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
// import { InitTheme } from '@/providers/Theme/InitTheme'
// import { ThemeToggle } from '@/components/ThemeToggle'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'
import { type Locale, defaultLocale } from '@/i18n/config'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

interface LayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: Locale }>
}

export default async function RootLayout({ children, params }: LayoutProps) {
  const { isEnabled: _isEnabled } = await draftMode()
  const { locale } = await params

  return (
    <html
      className={cn(GeistSans.variable, GeistMono.variable)}
      lang={locale || defaultLocale}
      // suppressHydrationWarning
    >
      <head>
        {/*<InitTheme />*/}
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <Providers locale={locale || defaultLocale}>
          {/*<AdminBar adminBarProps={{ preview: isEnabled }} />*/}
          <Header locale={locale || defaultLocale} />
          {children}
          <Footer locale={locale || defaultLocale} />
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
