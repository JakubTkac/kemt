import type { Block } from 'payload'

import { iconField } from '@/fields/iconField'
import { blockLexical } from '@/fields/blockLexical'

export const IconCard: Block = {
  slug: 'iconCard',
  imageURL: '/blocks/icon-card.svg',
  interfaceName: 'IconCardBlock',
  labels: {
    singular: { en: 'Icon Card', sk: 'Ikonová karta' },
    plural: { en: 'Icon Cards', sk: 'Ikonové karty' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    iconField({ required: true }),
    {
      name: 'content',
      type: 'richText',
      label: { en: 'Content', sk: 'Obsah' },
      localized: true,
      editor: blockLexical,
    },
  ],
}
