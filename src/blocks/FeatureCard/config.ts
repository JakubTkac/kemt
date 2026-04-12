import type { Block } from 'payload'

import { link } from '@/fields/link'

export const FeatureCard: Block = {
  slug: 'featureCard',
  imageURL: '/blocks/feature-card.svg',
  interfaceName: 'FeatureCardBlock',
  labels: {
    singular: { en: 'Feature Card', sk: 'Prezentačná karta' },
    plural: { en: 'Feature Cards', sk: 'Prezentačné karty' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Image', sk: 'Obrázok' },
      required: true,
    },
    {
      name: 'title',
      type: 'text',
      label: { en: 'Title', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    {
      name: 'description',
      type: 'textarea',
      label: { en: 'Description', sk: 'Popis' },
      localized: true,
    },
    {
      name: 'tag',
      type: 'select',
      label: { en: 'Tag', sk: 'Štítok' },
      defaultValue: 'none',
      options: [
        { label: { en: 'None', sk: 'Žiadny' }, value: 'none' },
        { label: { en: 'New', sk: 'Nové' }, value: 'new' },
        { label: { en: 'Recommended', sk: 'Odporúčané' }, value: 'recommended' },
        { label: { en: 'Popular', sk: 'Populárne' }, value: 'popular' },
        { label: { en: 'Updated', sk: 'Aktualizované' }, value: 'updated' },
        { label: { en: 'Custom', sk: 'Vlastný' }, value: 'custom' },
      ],
    },
    {
      name: 'customTag',
      type: 'text',
      label: { en: 'Custom Tag', sk: 'Vlastný štítok' },
      localized: true,
      admin: {
        condition: (_, siblingData) => siblingData?.tag === 'custom',
      },
    },
    {
      name: 'enableLink',
      type: 'checkbox',
      label: { en: 'Add link', sk: 'Pridať odkaz' },
      defaultValue: false,
    },
    link({
      disableLabel: true,
      appearances: false,
      overrides: {
        admin: {
          condition: (_data, siblingData) => Boolean(siblingData?.enableLink),
        },
      },
    }),
  ],
}
