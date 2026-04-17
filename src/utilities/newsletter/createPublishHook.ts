import type { CollectionAfterChangeHook } from 'payload'
import type { Locale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import { renderEmail, interpolate } from './renderEmail'
import {
  NEWSLETTER_SUBJECTS,
  getTemplateFields,
  findMatchingSubscriptions,
  type SubjectKey,
  type SubjectConfig,
} from './subjects'

const LOCALES: Locale[] = ['sk', 'en']

/**
 * Factory: returns an afterChange hook that sends newsletter emails
 * when the doc transitions from non-published to published.
 * Fire-and-forget — never blocks the admin save.
 */
export function createPublishNewsletterHook<Doc extends { id: number | string; _status?: string }>(
  subjectKey: SubjectKey,
): CollectionAfterChangeHook<Doc> {
  return async ({ doc, previousDoc, req, operation }) => {
    try {
      const isNowPublished = doc._status === 'published'
      const wasPublished = previousDoc?._status === 'published'
      req.payload.logger.info(
        {
          subjectKey,
          docId: doc.id,
          operation,
          isNowPublished,
          wasPublished,
          hasEmail: !!req.payload.email,
        },
        '[newsletter] afterChange fired',
      )
      if (!isNowPublished) return doc
      if (operation === 'update' && wasPublished) return doc
      if (!req.payload.email) {
        req.payload.logger.warn('[newsletter] SMTP not configured — publish notification skipped')
        return doc
      }

      // Fire-and-forget
      void dispatchNewsletter(subjectKey, doc, req.payload).catch((err) => {
        req.payload.logger.error(
          { err: err?.message || err, subjectKey, docId: doc.id },
          '[newsletter] dispatch failed',
        )
      })
    } catch (err) {
      req.payload.logger.error(
        { err: (err as Error)?.message || err, subjectKey, docId: doc.id },
        '[newsletter] hook error',
      )
    }
    return doc
  }
}

async function dispatchNewsletter<Doc extends { id: number | string }>(
  subjectKey: SubjectKey,
  doc: Doc,
  payload: import('payload').Payload,
): Promise<void> {
  const config = NEWSLETTER_SUBJECTS[subjectKey] as unknown as SubjectConfig<Doc>
  const siteUrl = getServerSideURL()

  // Preload localized data + templates per locale
  for (const locale of LOCALES) {
    // Fetch the doc again with locale so title/slug match the subscriber's language
    const localizedDoc = (await payload.findByID({
      collection: config.collectionSlug as 'events' | 'articles',
      id: doc.id,
      locale,
      depth: 1,
    })) as unknown as Doc

    if (!localizedDoc) continue

    const subscriptions = await findMatchingSubscriptions<Doc>(payload, config, localizedDoc, locale)
    payload.logger.info(
      { subjectKey, locale, docId: doc.id, matched: subscriptions.length },
      '[newsletter] matched subscribers',
    )
    if (subscriptions.length === 0) continue

    const [templates, settings] = await Promise.all([
      payload.findGlobal({ slug: 'email-templates', locale, depth: 0 }),
      payload.findGlobal({ slug: 'website-settings', locale, depth: 0 }),
    ])

    const siteName = (settings as { departmentName?: string })?.departmentName || 'KPS'
    const tpl = getTemplateFields(config.templateKey, templates as Parameters<typeof getTemplateFields>[1])
    const baseVars = config.buildVars(localizedDoc, locale, siteUrl)
    const unsubLabel =
      (templates as { unsubscribeLabel?: string })?.unsubscribeLabel || 'Unsubscribe'
    const footer = (templates as { footerText?: unknown })?.footerText

    // Batch sends — 25 per minute to respect typical SMTP rate limits
    const BATCH_SIZE = 25
    const BATCH_DELAY_MS = 60_000

    for (let i = 0; i < subscriptions.length; i += BATCH_SIZE) {
      const batch = subscriptions.slice(i, i + BATCH_SIZE)
      await Promise.allSettled(
        batch.map((sub) => {
          const unsubscribeUrl = `${siteUrl}/api/newsletter/unsubscribe?token=${sub.unsubscribeToken}`
          const vars = {
            ...baseVars,
            unsubscribeUrl,
            siteName,
            email: sub.email,
          }

          const { html, text } = renderEmail({
            siteName,
            introRichText: tpl.intro,
            ctaUrl: baseVars.url,
            ctaLabel: tpl.cta ?? undefined,
            footerRichText: footer,
            unsubscribeUrl,
            unsubscribeLabel: unsubLabel,
            vars,
          })

          return payload.sendEmail({
            to: sub.email,
            subject: interpolate(tpl.subject || '', vars),
            html,
            text,
          })
        }),
      )

      if (i + BATCH_SIZE < subscriptions.length) {
        await new Promise((r) => setTimeout(r, BATCH_DELAY_MS))
      }
    }

    payload.logger.info(
      { subjectKey, locale, count: subscriptions.length, docId: doc.id },
      '[newsletter] sent',
    )
  }
}
