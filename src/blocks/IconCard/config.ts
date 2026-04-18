import type { Block } from 'payload'

import { iconField } from '@/fields/iconField'
import { createBlockEditor } from '@/fields/blockLexical'
import { styleOptionsNoNone } from '@/utilities/blockStyles'
import { cardSizeField } from '@/utilities/cardSizes'

export const IconCard: Block = {
  slug: 'iconCard',
  imageURL: '/blocks/icon-card.svg',
  interfaceName: 'IconCardBlock',
  labels: {
    singular: { en: 'Icon Card', sk: 'Ikonová karta' },
    plural: { en: 'Icon Cards', sk: 'Ikonové karty' },
  },
  admin: { group: { en: 'Cards', sk: 'Karty' } },
  fields: [
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'secondary',
      options: [...styleOptionsNoNone],
    },
    iconField({ required: true }),
    {
      name: 'content',
      type: 'richText',
      label: { en: 'Content', sk: 'Obsah' },
      localized: true,
      editor: createBlockEditor({ noInlineBlocks: true }),
    },
    cardSizeField({ defaultValue: 'md' }),
  ],
}
