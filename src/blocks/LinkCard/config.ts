import type { Block } from 'payload'

import { link } from '@/fields/link'

export const LinkCard: Block = {
  slug: 'linkCard',
  imageURL: '/blocks/link-card.svg',
  interfaceName: 'LinkCardBlock',
  labels: {
    singular: { en: 'Link Card', sk: 'Odkazová karta' },
    plural: { en: 'Link Cards', sk: 'Odkazové karty' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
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
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Image', sk: 'Obrázok' },
      admin: {
        description: {
          en: 'Photo for the card. If empty, the card uses a dark background with the icon.',
          sk: 'Fotografia pre kartu. Ak je prázdna, karta použije tmavé pozadie s ikonou.',
        },
      },
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Icon', sk: 'Ikona' },
      admin: {
        description: {
          en: 'Icon/SVG shown when no image is set. Displayed on dark background.',
          sk: 'Ikona/SVG zobrazená keď nie je nastavený obrázok. Zobrazená na tmavom pozadí.',
        },
      },
    },
    link({
      disableLabel: true,
      appearances: false,
    }),
  ],
}
