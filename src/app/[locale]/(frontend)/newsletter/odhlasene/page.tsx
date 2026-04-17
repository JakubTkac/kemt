import React from 'react'
import { type Locale, defaultLocale } from '@/i18n/config'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { UiTranslation } from '@/payload-types'
import { NewsletterStatusPage } from '../_StatusPage'

export const dynamic = 'force-dynamic'

type Args = { params: Promise<{ locale?: Locale }> }

export default async function NewsletterUnsubscribedPage({ params: paramsPromise }: Args) {
  const { locale = defaultLocale } = await paramsPromise
  const ui = (await getCachedGlobal('ui-translations', 0, locale)()) as UiTranslation

  return (
    <NewsletterStatusPage
      locale={locale}
      title={ui.newsletterUnsubscribedTitle || 'Odber zrušený'}
      body={ui.newsletterUnsubscribedBody || 'Boli ste úspešne odhlásení z odberu.'}
      backHref={`/${locale}`}
      backLabel={locale === 'en' ? 'Back to homepage' : 'Späť na domovskú stránku'}
    />
  )
}
