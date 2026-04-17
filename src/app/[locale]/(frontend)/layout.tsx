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
import { type Locale, defaultLocale, locales } from '@/i18n/config'
import { CookieConsent } from '@/components/CookieConsent'
import { LocaleFallbackToast } from '@/components/LocaleFallbackToast'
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

  // Fetch UI translations in every locale so the fallback toast can render its
  // message in the locale the user originally requested (not the page's locale).
  const allUiTranslations = await Promise.all(
    locales.map(async (loc) => {
      const ui = (await getCachedGlobal('ui-translations', 0, loc))() as Promise<UiTranslation>
      return [loc, await ui] as const
    }),
  )
  const fallbackMessages = Object.fromEntries(
    allUiTranslations.map(([loc, ui]) => [
      loc,
      ui.localeFallbackMessage ||
        (loc === 'sk'
          ? 'Tento obsah nie je dostupný v zvolenom jazyku. Zobrazuje sa v pôvodnom jazyku.'
          : 'This content is not available in the selected language. Showing in the original language.'),
    ]),
  ) as Record<Locale, string>
  const fallbackCloseLabels = Object.fromEntries(
    allUiTranslations.map(([loc, ui]) => [loc, ui.closeAriaLabel || (loc === 'sk' ? 'Zavrieť' : 'Close')]),
  ) as Record<Locale, string>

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'EducationalOrganization',
              name: websiteSettings?.departmentName || 'Katedra počítačových sietí',
              alternateName: 'KPS',
              url: getServerSideURL(),
              logo: `${getServerSideURL()}/kemt_logo.webp`,
              parentOrganization: {
                '@type': 'CollegeOrUniversity',
                name: 'Technická univerzita v Košiciach',
                alternateName: 'TUKE',
                department: {
                  '@type': 'EducationalOrganization',
                  name: 'Fakulta elektrotechniky a informatiky',
                  alternateName: 'FEI',
                },
              },
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Letná 1/9',
                addressLocality: 'Košice-Sever',
                postalCode: '042 00',
                addressCountry: 'SK',
              },
              sameAs: [
                'https://facebook.com/kemt.sk',
                'https://instagram.com/kps.fei.tuke',
                'https://linkedin.com/company/katedra-elektroniky-a-multimedi',
                'https://youtube.com/channel/UCO__BIFavYdeYu6AfxlGChw',
              ],
            }),
          }}
        />
      </head>
      <body>
        <Providers locale={currentLocale}>
          {/*<AdminBar adminBarProps={{ preview: isEnabled }} />*/}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-background focus:text-foreground focus:px-4 focus:py-2 focus:border-2 focus:border-primary focus:rounded focus:outline-none"
          >
            {currentLocale === 'sk' ? 'Preskočiť na obsah' : 'Skip to main content'}
          </a>
          <a
            href="#site-footer"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-56 focus:z-[100] focus:bg-background focus:text-foreground focus:px-4 focus:py-2 focus:border-2 focus:border-primary focus:rounded focus:outline-none"
          >
            {currentLocale === 'sk' ? 'Preskočiť na pätu' : 'Skip to footer'}
          </a>
          <Header locale={currentLocale} />
          <main id="main-content">{children}</main>
          <Footer locale={currentLocale} />
          <LocaleFallbackToast messages={fallbackMessages} closeLabels={fallbackCloseLabels} />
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
