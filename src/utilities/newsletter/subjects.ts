import type { Payload, Where } from 'payload'
import type { Article, Event, EmailTemplate } from '@/payload-types'
import type { Locale } from '@/i18n/config'

export type SubscriptionMatch = { where: Where; scope: string }

export type TemplateKey = 'event' | 'event-updated' | 'article'

export interface SubjectConfig<Doc> {
  collectionSlug: string
  buildMatches: (doc: Doc, templateKey: TemplateKey) => SubscriptionMatch[]
  buildVars: (doc: Doc, locale: Locale, siteUrl: string) => Record<string, string>
  templateKey: TemplateKey
}

export const NEWSLETTER_SUBJECTS = {
  events: {
    collectionSlug: 'events',
    buildMatches: (doc, templateKey): SubscriptionMatch[] => {
      // Date/time change → only notify per-event subscribers, NOT event-all
      const perEvent: SubscriptionMatch = {
        scope: 'event',
        where: {
          and: [
            { scope: { equals: 'event' } },
            { 'target.value': { equals: doc.id } },
            { status: { equals: 'confirmed' } },
          ],
        } as Where,
      }
      if (templateKey === 'event-updated') return [perEvent]

      // First publish → notify per-event first (more specific), then event-all.
      // Dedup in findMatchingSubscriptions keeps the per-event row's unsubscribe token.
      const all: SubscriptionMatch = {
        scope: 'event-all',
        where: {
          and: [
            { scope: { equals: 'event-all' } },
            { status: { equals: 'confirmed' } },
          ],
        } as Where,
      }
      return [perEvent, all]
    },
    buildVars: (doc, locale, siteUrl) => {
      const pathMap: Record<string, string> = { sk: 'udalosti', en: 'events' }
      const segment = pathMap[locale] || 'udalosti'
      const slug = typeof doc.slug === 'string' ? doc.slug : ''
      const url = `${siteUrl}/${locale}/archive/${segment}/${slug}`
      const start = doc.startDate ? new Date(doc.startDate as string) : null
      const end = doc.endDate ? new Date(doc.endDate as string) : null
      const fmt = (d: Date) => d.toLocaleDateString(locale === 'en' ? 'en-GB' : 'sk-SK')
      const dateRange =
        start && end
          ? start.toDateString() === end.toDateString()
            ? fmt(start)
            : `${fmt(start)} – ${fmt(end)}`
          : ''
      return {
        title: (doc.title as string) || '',
        url,
        dateRange,
      }
    },
    templateKey: 'event',
  } satisfies SubjectConfig<Event>,

  articles: {
    collectionSlug: 'articles',
    buildMatches: (doc, _templateKey): SubscriptionMatch[] => {
      // More-specific matches first (category) — dedup logic in
      // findMatchingSubscriptions keeps the first-seen email, which preserves
      // the category-scoped unsubscribe token for users matching both scopes.
      const categoryId = typeof doc.category === 'object' ? doc.category?.id : doc.category
      const matches: SubscriptionMatch[] = []
      if (categoryId) {
        matches.push({
          scope: 'article-category',
          where: {
            and: [
              { scope: { equals: 'article-category' } },
              { 'target.value': { equals: categoryId } },
              { status: { equals: 'confirmed' } },
            ],
          } as Where,
        })
      }
      matches.push({
        scope: 'article-all',
        where: {
          and: [
            { scope: { equals: 'article-all' } },
            { status: { equals: 'confirmed' } },
          ],
        } as Where,
      })
      return matches
    },
    buildVars: (doc, locale, siteUrl) => {
      const pathMap: Record<string, string> = { sk: 'clanky', en: 'articles' }
      const segment = pathMap[locale] || 'clanky'
      const slug = typeof doc.slug === 'string' ? doc.slug : ''
      const url = `${siteUrl}/${locale}/archive/${segment}/${slug}`
      const categoryName =
        typeof doc.category === 'object' && doc.category?.title ? String(doc.category.title) : ''
      return {
        title: (doc.title as string) || '',
        url,
        categoryName,
      }
    },
    templateKey: 'article',
  } satisfies SubjectConfig<Article>,
} as const

export type SubjectKey = keyof typeof NEWSLETTER_SUBJECTS

export function getTemplateFields(templateKey: TemplateKey, template: EmailTemplate) {
  if (templateKey === 'event') {
    return {
      subject: template.eventPublishedSubject,
      intro: template.eventPublishedIntro,
      cta: template.eventPublishedCta,
    }
  }
  if (templateKey === 'event-updated') {
    return {
      subject: (template as EmailTemplate & { eventUpdatedSubject?: string }).eventUpdatedSubject,
      intro: (template as EmailTemplate & { eventUpdatedIntro?: unknown }).eventUpdatedIntro,
      cta: (template as EmailTemplate & { eventUpdatedCta?: string }).eventUpdatedCta,
    }
  }
  return {
    subject: template.articlePublishedSubject,
    intro: template.articlePublishedIntro,
    cta: template.articlePublishedCta,
  }
}

export async function findMatchingSubscriptions<Doc extends { id: number | string }>(
  payload: Payload,
  config: SubjectConfig<Doc>,
  doc: Doc,
  locale: Locale,
  templateKey: TemplateKey,
) {
  // Iterate matches in the order `buildMatches` returned them. More-specific matches
  // (e.g. per-category, per-event) MUST come first — that way when the same email
  // appears in both lists, we keep the specific row's unsubscribe token.
  // Dedup is by email — a single subscriber gets one email per locale even if they
  // match multiple overlapping scopes (e.g. article-all + article-category).
  const matches = config.buildMatches(doc, templateKey)
  const seenEmails = new Set<string>()
  const results: Array<{ id: number | string; email: string; unsubscribeToken: string; locale: Locale }> = []

  for (const m of matches) {
    const where: Where = {
      and: [m.where, { locale: { equals: locale } }],
    }
    const { docs } = await payload.find({
      collection: 'newsletter-subscriptions',
      where,
      limit: 5000,
      depth: 0,
      pagination: false,
    })
    for (const d of docs) {
      if (!d.email || !d.unsubscribeToken) continue
      const key = d.email.toLowerCase()
      if (seenEmails.has(key)) continue
      seenEmails.add(key)
      results.push({
        id: d.id,
        email: d.email,
        unsubscribeToken: d.unsubscribeToken,
        locale: (d.locale || 'sk') as Locale,
      })
    }
  }
  return results
}
