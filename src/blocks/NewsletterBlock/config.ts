import type { Block } from 'payload'

export const NewsletterBlock: Block = {
  slug: 'newsletter',
  imageURL: '/blocks/newsletter.svg',
  interfaceName: 'NewsletterBlock',
  labels: {
    singular: { en: 'Newsletter Signup', sk: 'Prihlásenie na newsletter' },
    plural: { en: 'Newsletter Signups', sk: 'Prihlásenia na newsletter' },
  },
  admin: { group: { en: 'Data & Lists', sk: 'Dáta a zoznamy' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      localized: true,
      label: { en: 'Heading', sk: 'Nadpis' },
      admin: {
        description: {
          en: 'Leave empty to use the default heading from UI Translations.',
          sk: 'Nechajte prázdne pre predvolený nadpis z UI prekladov.',
        },
      },
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
      label: { en: 'Description', sk: 'Popis' },
      admin: {
        description: {
          en: 'Leave empty to use the default description from UI Translations.',
          sk: 'Nechajte prázdne pre predvolený popis z UI prekladov.',
        },
      },
    },
    {
      name: 'scope',
      type: 'select',
      required: true,
      defaultValue: 'article-all',
      options: [
        { label: { en: 'All Articles', sk: 'Všetky články' }, value: 'article-all' },
        { label: { en: 'Article Category', sk: 'Kategória článkov' }, value: 'article-category' },
        { label: { en: 'All Events', sk: 'Všetky udalosti' }, value: 'event-all' },
        { label: { en: 'Specific Event', sk: 'Konkrétna udalosť' }, value: 'event' },
      ],
    },
    {
      name: 'articleCategory',
      type: 'relationship',
      relationTo: 'article-categories',
      label: { en: 'Article Category', sk: 'Kategória článkov' },
      admin: {
        condition: (_, s) => s?.scope === 'article-category',
      },
    },
    {
      name: 'event',
      type: 'relationship',
      relationTo: 'events',
      label: { en: 'Event', sk: 'Udalosť' },
      admin: {
        condition: (_, s) => s?.scope === 'event',
      },
    },
  ],
}
