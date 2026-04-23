import type { CollectionConfig, FieldHook } from 'payload'
import { authenticated } from '../../access/authenticated'

/** Builds a deterministic dedup key from (email, scope, locale, targetId). */
const buildSubscriptionKey = (data: {
  email?: string | null
  scope?: string | null
  locale?: string | null
  target?: { value?: string | number | null } | null
}): string => {
  const email = (data.email || '').trim().toLowerCase()
  const scope = data.scope || ''
  const locale = data.locale || ''
  const targetId =
    data.target && typeof data.target === 'object' && data.target.value != null
      ? String(data.target.value)
      : ''
  return `${email}|${scope}|${locale}|${targetId}`
}

const computeKey: FieldHook = ({ data }) =>
  buildSubscriptionKey((data ?? {}) as Parameters<typeof buildSubscriptionKey>[0])

export const NewsletterSubscriptions: CollectionConfig = {
  slug: 'newsletter-subscriptions',
  labels: {
    singular: { en: 'Subscription', sk: 'Odber' },
    plural: { en: 'Subscriptions', sk: 'Odbery' },
  },
  access: {
    create: () => true,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'scope', 'status', 'locale', 'confirmedAt'],
    listSearchableFields: ['email'],
    group: { en: 'Newsletter', sk: 'Newsletter' },
    enableListViewSelectAPI: true,
  },
  fields: [
    {
      name: 'email',
      type: 'email',
      required: true,
      index: true,
      admin: {
        description: {
          en: 'Subscriber email address.',
          sk: 'E-mail odberateľa.',
        },
      },
    },
    {
      name: 'scope',
      type: 'select',
      required: true,
      options: [
        { label: { en: 'All Articles', sk: 'Všetky články' }, value: 'article-all' },
        { label: { en: 'Article Category', sk: 'Kategória článkov' }, value: 'article-category' },
        { label: { en: 'All Events', sk: 'Všetky udalosti' }, value: 'event-all' },
        { label: { en: 'Event', sk: 'Udalosť' }, value: 'event' },
      ],
      admin: {
        description: {
          en: 'What this subscriber wants to be notified about.',
          sk: 'Čo chce odberateľ dostávať.',
        },
      },
    },
    {
      name: 'target',
      type: 'relationship',
      relationTo: ['events', 'article-categories'],
      admin: {
        condition: (_, s) => s?.scope === 'event' || s?.scope === 'article-category',
        description: {
          en: 'Specific event or article category. Not required for "All Articles".',
          sk: 'Konkrétna udalosť alebo kategória. Nie je potrebné pre "Všetky články".',
        },
      },
    },
    {
      name: 'locale',
      type: 'select',
      required: true,
      defaultValue: 'sk',
      options: [
        { label: 'Slovenčina', value: 'sk' },
        { label: 'English', value: 'en' },
      ],
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'pending',
      index: true,
      options: [
        { label: { en: 'Pending confirmation', sk: 'Čaká na potvrdenie' }, value: 'pending' },
        { label: { en: 'Confirmed', sk: 'Potvrdené' }, value: 'confirmed' },
        { label: { en: 'Unsubscribed', sk: 'Odhlásené' }, value: 'unsubscribed' },
      ],
    },
    {
      name: 'confirmToken',
      type: 'text',
      index: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'unsubscribeToken',
      type: 'text',
      index: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'confirmedAt',
      type: 'date',
      admin: { readOnly: true, position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'unsubscribedAt',
      type: 'date',
      admin: { readOnly: true, position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'consentIp',
      type: 'text',
      admin: { readOnly: true, position: 'sidebar' },
    },
    {
      name: 'consentUserAgent',
      type: 'textarea',
      admin: { readOnly: true, position: 'sidebar' },
    },
    {
      name: 'subscriptionKey',
      type: 'text',
      unique: true,
      index: true,
      admin: { hidden: true },
      hooks: {
        beforeValidate: [computeKey],
      },
    },
  ],

  timestamps: true,
}

export { buildSubscriptionKey }
