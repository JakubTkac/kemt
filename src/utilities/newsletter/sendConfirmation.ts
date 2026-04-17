import type { Payload } from 'payload'
import type { Locale } from '@/i18n/config'
import { renderEmail, interpolate } from './renderEmail'
import { resolveScopeLabel } from './scopeLabel'

/**
 * Sends a double opt-in confirmation email to a pending subscription.
 * Fire-and-forget at the caller site — logs errors but does not throw.
 */
export async function sendConfirmationEmail(
  payload: Payload,
  subscription: {
    id: number | string
    email: string
    confirmToken: string
    unsubscribeToken: string
    locale: Locale
    scope: string
    target?: { relationTo?: string; value?: string | number | null } | null
  },
  siteUrl: string,
): Promise<void> {
  try {
    if (!payload.email) {
      payload.logger.warn('[newsletter] SMTP not configured — confirmation email skipped')
      return
    }

    const [templates, settings, scopeInfo] = await Promise.all([
      payload.findGlobal({ slug: 'email-templates', locale: subscription.locale, depth: 0 }),
      payload.findGlobal({ slug: 'website-settings', locale: subscription.locale, depth: 0 }),
      resolveScopeLabel(payload, subscription.scope, subscription.target ?? null, subscription.locale),
    ])

    const confirmUrl = `${siteUrl}/api/newsletter/confirm?token=${subscription.confirmToken}`
    const unsubscribeUrl = `${siteUrl}/api/newsletter/unsubscribe?token=${subscription.unsubscribeToken}`
    const siteName = (settings as { departmentName?: string })?.departmentName || 'KPS'

    const vars = {
      confirmUrl,
      unsubscribeUrl,
      siteName,
      email: subscription.email,
      scopeLabel: scopeInfo.scopeLabel,
      scopeType: scopeInfo.scopeType,
    }

    const subject = interpolate(
      (templates as { confirmationSubject?: string })?.confirmationSubject || 'Confirm your subscription',
      vars,
    )
    const ctaLabel = (templates as { confirmationCta?: string })?.confirmationCta || 'Confirm subscription'
    const intro = (templates as { confirmationIntro?: unknown })?.confirmationIntro
    const footer = (templates as { footerText?: unknown })?.footerText
    const unsubLabel = (templates as { unsubscribeLabel?: string })?.unsubscribeLabel

    const { html, text } = renderEmail({
      siteName,
      introRichText: intro,
      ctaUrl: confirmUrl,
      ctaLabel,
      footerRichText: footer,
      unsubscribeUrl,
      unsubscribeLabel: unsubLabel,
      vars,
    })

    await payload.sendEmail({
      to: subscription.email,
      subject,
      html,
      text,
    })
  } catch (err) {
    payload.logger.error({ err, subscriptionId: subscription.id }, '[newsletter] failed to send confirmation')
  }
}
