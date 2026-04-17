'use client'

import React, { useState, useId } from 'react'
import { useUiTranslations } from '@/providers/UiTranslationContext'
import { useWebsiteSettings } from '@/providers/WebsiteSettingsContext'
import { Loader2 } from 'lucide-react'

export type NewsletterScope = 'article-all' | 'article-category' | 'event' | 'event-all'

interface NewsletterSectionProps {
  scope?: NewsletterScope
  /** Required when scope = article-category or event */
  targetId?: number | string
  /** Category name — shown in the "only category X" option label when scope is article-all */
  categoryName?: string
  /** Category id — if set alongside article-all mode, user can switch to category scope */
  categoryId?: number | string
  locale?: string
  /** Visual variant: "card" (default) = self-contained card; "compact" = no card padding */
  variant?: 'card' | 'compact'
  /** Optional heading override. When null, no heading renders. */
  heading?: string | null
  /** Optional description override */
  description?: string | null
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({
  scope: initialScope = 'article-all',
  targetId,
  categoryName,
  categoryId,
  locale = 'sk',
  variant = 'card',
  heading,
  description,
}) => {
  const ui = useUiTranslations()
  const settings = useWebsiteSettings()
  const emailId = useId()
  const consentId = useId()

  const offersCategoryToggle = initialScope === 'article-all' && Boolean(categoryId)

  const [scope, setScope] = useState<NewsletterScope>(initialScope)
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  type FormState =
    | 'idle'
    | 'submitting'
    | 'created'
    | 'resent'
    | 'already-confirmed'
    | 'throttled'
    | 'rate-limited'
    | 'error'
  const [state, setState] = useState<FormState>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (state === 'submitting' || !consent) return
    setState('submitting')
    const effectiveTarget = scope === 'article-category' ? categoryId : targetId
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          scope,
          targetId: effectiveTarget,
          locale,
          consent: true,
        }),
      })
      const data = (await res.json().catch(() => ({}))) as { state?: string }
      if (!res.ok || data.state === 'invalid') {
        setState('error')
        return
      }
      const s = data.state
      if (
        s === 'created' ||
        s === 'resent' ||
        s === 'already-confirmed' ||
        s === 'throttled' ||
        s === 'rate-limited'
      ) {
        setState(s)
        if (s !== 'rate-limited') setEmail('')
      } else {
        setState('error')
      }
    } catch {
      setState('error')
    }
  }

  const headingText =
    heading !== undefined ? heading : ui.newsletterHeading || 'Prihláste sa na odber'
  const descriptionText =
    description !== undefined
      ? description
      : ui.newsletterDescription ||
        'Dostávajte upozornenia o nových článkoch a udalostiach.'

  const privacyUrl = settings?.privacyPolicyUrl
  const privacyLabel = ui.newsletterPrivacyLinkLabel || 'Zásady ochrany osobných údajov'
  const categoryOptionLabel = (ui.newsletterScopeCategory || 'Iba kategória {category}').replace(
    '{category}',
    categoryName || '',
  )

  const wrapperClass =
    variant === 'card'
      ? 'container mx-auto px-px-sm py-sp-lg'
      : ''
  const innerClass =
    variant === 'card'
      ? 'mx-auto max-w-2xl rounded-lg border border-border bg-card p-sp-md md:p-sp-lg'
      : ''

  if (
    state === 'created' ||
    state === 'resent' ||
    state === 'already-confirmed' ||
    state === 'throttled'
  ) {
    const message =
      state === 'already-confirmed'
        ? ui.newsletterAlreadySubscribed || 'Tento e-mail je už prihlásený na odber.'
        : state === 'throttled'
          ? ui.newsletterThrottled ||
            'Potvrdzovací e-mail sme vám poslali pred chvíľou. Skontrolujte si schránku.'
          : state === 'resent'
            ? ui.newsletterResent ||
              'Poslali sme vám nový potvrdzovací e-mail. Skontrolujte si schránku.'
            : ui.newsletterSuccess ||
              'Skontrolujte si e-mail pre potvrdenie odberu.'
    return (
      <section className={wrapperClass} aria-live="polite">
        <div className={innerClass}>
          <p className="text-block-base text-foreground">{message}</p>
        </div>
      </section>
    )
  }

  return (
    <section className={wrapperClass} aria-label={headingText || 'Newsletter'}>
      <div className={innerClass}>
        {headingText && (
          <h2 className="text-block-xl md:text-block-2xl font-bold text-foreground mb-sp-xs">
            {headingText}
          </h2>
        )}
        {descriptionText && (
          <p className="text-block-sm md:text-block-base text-muted-foreground mb-sp-md">
            {descriptionText}
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-sp-sm">
          {offersCategoryToggle && (
            <fieldset className="flex flex-col gap-sp-xs md:flex-row md:gap-sp-md">
              <legend className="sr-only">
                {ui.newsletterHeading || 'Prihláste sa na odber'}
              </legend>
              <label className="flex items-center gap-2 text-block-sm">
                <input
                  type="radio"
                  name="scope"
                  value="article-all"
                  checked={scope === 'article-all'}
                  onChange={() => setScope('article-all')}
                />
                {ui.newsletterScopeAll || 'Všetky články'}
              </label>
              <label className="flex items-center gap-2 text-block-sm">
                <input
                  type="radio"
                  name="scope"
                  value="article-category"
                  checked={scope === 'article-category'}
                  onChange={() => setScope('article-category')}
                />
                {categoryOptionLabel}
              </label>
            </fieldset>
          )}

          <div className="flex flex-col gap-sp-xs md:flex-row md:items-stretch">
            <label htmlFor={emailId} className="sr-only">
              {ui.newsletterEmailLabel || 'E-mailová adresa'}
            </label>
            <input
              id={emailId}
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={ui.newsletterEmailPlaceholder || 'Zadajte e-mail'}
              className="flex-1 rounded border border-border bg-background px-3 py-2 text-block-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <button
              type="submit"
              disabled={state === 'submitting' || !consent}
              className="inline-flex items-center justify-center gap-2 rounded bg-primary px-4 py-2 text-block-sm font-semibold text-primary-foreground transition-colors hover:opacity-90 disabled:opacity-50"
            >
              {state === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {state === 'submitting'
                ? ui.newsletterSubmitting || 'Odosielam…'
                : ui.newsletterSubmit || 'Prihlásiť sa na odber'}
            </button>
          </div>

          <label htmlFor={consentId} className="flex items-start gap-2 text-block-xs text-foreground">
            <input
              id={consentId}
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5"
            />
            <span>
              {ui.newsletterConsentLabel ||
                'Súhlasím so spracovaním e-mailu na účely zasielania oznámení.'}
              {privacyUrl && (
                <>
                  {' '}
                  <a
                    href={privacyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:no-underline"
                  >
                    {privacyLabel}
                  </a>
                  .
                </>
              )}
            </span>
          </label>

          {state === 'error' && (
            <p className="text-block-sm text-destructive" role="alert">
              {ui.newsletterError || 'Niečo sa pokazilo. Skúste to prosím neskôr.'}
            </p>
          )}
          {state === 'rate-limited' && (
            <p className="text-block-sm text-destructive" role="alert">
              {ui.newsletterRateLimited ||
                'Prekročili ste povolený počet pokusov. Skúste to prosím neskôr.'}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
