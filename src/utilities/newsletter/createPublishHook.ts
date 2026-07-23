import type { CollectionAfterChangeHook, PayloadRequest } from 'payload'
import type { Locale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import { renderEmail, interpolate } from './renderEmail'
import {
  NEWSLETTER_SUBJECTS,
  getTemplateFields,
  findMatchingSubscriptions,
  type SubjectKey,
  type SubjectConfig,
  type TemplateKey,
} from './subjects'

const EVENT_CHANGE_FIELDS = ['startDate', 'endDate', 'startTime', 'endTime', 'allDay'] as const

function eventDateTimeChanged(
  prev: Record<string, unknown>,
  curr: Record<string, unknown>,
): boolean {
  return EVENT_CHANGE_FIELDS.some((f) => prev[f] !== curr[f])
}

const LOCALES: Locale[] = ['sk', 'en']

export function createEventChangeHook(): CollectionAfterChangeHook {
  return async ({ doc, previousDoc, req, operation }) => {
    try {
      if (operation !== 'update') return doc
      if (doc._status !== 'published' || previousDoc?._status !== 'published') return doc
      if (!req.payload.email) return doc

      const changed = eventDateTimeChanged(
        previousDoc as Record<string, unknown>,
        doc as Record<string, unknown>,
      )
      if (!changed) return doc

      await dispatchNewsletter('events', doc, req.payload, 'event-updated', req)
    } catch (err) {
      req.payload.logger.error(
        { err: (err as Error)?.message || err, docId: doc.id },
        '[newsletter] event change hook error',
      )
    }
    return doc
  }
}

export function createPublishNewsletterHook<Doc extends { id: number | string; _status?: string }>(
  subjectKey: SubjectKey,
): CollectionAfterChangeHook<Doc> {
  return async ({ doc, previousDoc, req, operation }) => {
    try {
      const isNowPublished = doc._status === 'published'
      const wasPublished = previousDoc?._status === 'published'
      if (!isNowPublished) return doc
      if (operation === 'update' && wasPublished) return doc
      if (!req.payload.email) return doc

      req.payload.logger.info(
        {
          subjectKey,
          docId: doc.id,
          operation,
          status: doc._status,
          previousStatus: previousDoc?._status,
        },
        '[newsletter] dispatch queued',
      )
      await dispatchNewsletter(subjectKey, doc, req.payload, undefined, req)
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
  templateOverride?: TemplateKey,
  req?: PayloadRequest,
): Promise<void> {
  const config = NEWSLETTER_SUBJECTS[subjectKey] as unknown as SubjectConfig<Doc>
  const effectiveTemplateKey: TemplateKey = templateOverride ?? config.templateKey
  const siteUrl = getServerSideURL()

  const { totalDocs } = await payload.count({
    collection: 'newsletter-subscriptions',
    req,
    where: { status: { equals: 'confirmed' } },
  })
  if (totalDocs === 0) return

  for (const locale of LOCALES) {
    let localizedDoc: Doc
    try {
      localizedDoc = (await payload.findByID({
        collection: config.collectionSlug as 'events' | 'articles',
        id: doc.id,
        locale,
        depth: 1,
        req,
      })) as unknown as Doc
    } catch (err) {
      payload.logger.warn(
        { err: (err as Error)?.message || err, subjectKey, locale, docId: doc.id },
        '[newsletter] localized document lookup failed',
      )
      continue
    }

    if (!localizedDoc) continue

    const subscriptions = await findMatchingSubscriptions<Doc>(
      payload,
      config,
      localizedDoc,
      locale,
      effectiveTemplateKey,
      req,
    )
    if (subscriptions.length === 0) {
      payload.logger.info(
        { subjectKey, locale, docId: doc.id },
        '[newsletter] no matching subscriptions',
      )
      continue
    }

    const [templates, settings] = await Promise.all([
      payload.findGlobal({ slug: 'email-templates', locale, depth: 0, req }),
      payload.findGlobal({ slug: 'website-settings', locale, depth: 0, req }),
    ])

    const siteName = (settings as { departmentName?: string })?.departmentName || 'KPS'
    const tpl = getTemplateFields(
      effectiveTemplateKey,
      templates as Parameters<typeof getTemplateFields>[1],
    )
    const baseVars = config.buildVars(localizedDoc, locale, siteUrl)
    const unsubLabel =
      (templates as { unsubscribeLabel?: string })?.unsubscribeLabel || 'Unsubscribe'
    const footer = (templates as { footerText?: unknown })?.footerText

    const BATCH_SIZE = 25
    const BATCH_DELAY_MS = 60_000

    let sentCount = 0
    let failedCount = 0

    for (let i = 0; i < subscriptions.length; i += BATCH_SIZE) {
      const batch = subscriptions.slice(i, i + BATCH_SIZE)
      const settled = await Promise.allSettled(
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

      settled.forEach((result, index) => {
        const subscription = batch[index]
        if (result.status === 'fulfilled') {
          sentCount++
          return
        }

        failedCount++
        payload.logger.error(
          {
            subjectKey,
            locale,
            docId: doc.id,
            email: subscription.email,
            err: result.reason?.message || result.reason,
          },
          '[newsletter] email send failed',
        )
      })

      if (i + BATCH_SIZE < subscriptions.length) {
        await new Promise((r) => setTimeout(r, BATCH_DELAY_MS))
      }
    }

    payload.logger.info(
      { subjectKey, locale, sentCount, failedCount, total: subscriptions.length, docId: doc.id },
      '[newsletter] sent',
    )
  }
}
