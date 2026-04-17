import React from 'react'
import Link from 'next/link'
import { type Locale, defaultLocale } from '@/i18n/config'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { UiTranslation } from '@/payload-types'
import { UnsubscribeAllButton } from '@/components/UnsubscribeAllButton'

export const dynamic = 'force-dynamic'

type Args = {
  params: Promise<{ locale?: Locale }>
  searchParams: Promise<{ token?: string }>
}

export default async function NewsletterUnsubscribedPage({
  params: paramsPromise,
  searchParams: searchParamsPromise,
}: Args) {
  const { locale = defaultLocale } = await paramsPromise
  const { token } = await searchParamsPromise
  const ui = (await getCachedGlobal('ui-translations', 0, locale)()) as UiTranslation

  const title = ui.newsletterUnsubscribedTitle || 'Odber zrušený'
  const body = ui.newsletterUnsubscribedBody || 'Boli ste úspešne odhlásení z odberu.'
  const backHref = `/${locale}`
  const backLabel = locale === 'en' ? 'Back to homepage' : 'Späť na domovskú stránku'

  return (
    <main className="container mx-auto px-px-sm py-sp-xl">
      <div className="mx-auto max-w-2xl rounded-lg border border-border bg-card p-sp-lg text-center">
        <h1 className="text-block-2xl md:text-block-3xl font-bold text-foreground mb-sp-sm">
          {title}
        </h1>
        <p className="text-block-base text-foreground mb-sp-lg">{body}</p>

        {token && (
          <UnsubscribeAllButton
            token={token}
            prompt={
              ui.newsletterUnsubAllPrompt ||
              'Chcete odhlásiť aj všetky ostatné odbery s touto e-mailovou adresou?'
            }
            buttonLabel={ui.newsletterUnsubAllButton || 'Odhlásiť všetky odbery'}
            submittingLabel={ui.newsletterSubmitting || 'Odosielam…'}
            successMessage={
              ui.newsletterUnsubAllSuccess || 'Odhlásili sme vás zo všetkých odberov.'
            }
            errorLabel={ui.newsletterError || 'Niečo sa pokazilo. Skúste to prosím neskôr.'}
          />
        )}

        <div className="mt-sp-lg">
          <Link
            href={backHref}
            className="inline-block rounded bg-primary px-4 py-2 text-block-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            {backLabel}
          </Link>
        </div>
      </div>
    </main>
  )
}
