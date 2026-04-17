import React from 'react'
import { type Locale, defaultLocale } from '@/i18n/config'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { UiTranslation } from '@/payload-types'
import { NewsletterStatusPage } from '../_StatusPage'

export const dynamic = 'force-dynamic'

type Args = { params: Promise<{ locale?: Locale }> }

export default async function NewsletterErrorPage({ params: paramsPromise }: Args) {
  const { locale = defaultLocale } = await paramsPromise
  const ui = (await getCachedGlobal('ui-translations', 0, locale)()) as UiTranslation

  return (
    <NewsletterStatusPage
      locale={locale}
      title={ui.newsletterErrorTitle || 'Neplatný odkaz'}
      body={ui.newsletterErrorBody || 'Tento odkaz je neplatný alebo vypršal.'}
      backHref={`/${locale}`}
      backLabel={locale === 'en' ? 'Back to homepage' : 'Späť na domovskú stránku'}
    />
  )
}
