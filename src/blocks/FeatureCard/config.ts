import type { Block } from 'payload'

import { link } from '@/fields/link'
import { createBlockEditor } from '@/fields/blockLexical'
import { styleOptionsNoNone } from '@/utilities/blockStyles'
import { cardSizeField } from '@/utilities/cardSizes'

export const FeatureCard: Block = {
  slug: 'featureCard',
  imageURL: '/blocks/feature-card.svg',
  interfaceName: 'FeatureCardBlock',
  labels: {
    singular: { en: 'Feature Card', sk: 'Prezentačná karta' },
    plural: { en: 'Feature Cards', sk: 'Prezentačné karty' },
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
    {
      name: 'imagePosition',
      type: 'select',
      label: { en: 'Image Position', sk: 'Pozícia obrázka' },
      defaultValue: 'left',
      options: [
        { label: { en: 'Left', sk: 'Vľavo' }, value: 'left' },
        { label: { en: 'Right', sk: 'Vpravo' }, value: 'right' },
      ],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Image', sk: 'Obrázok' },
      required: true,
      filterOptions: {
        mimeType: { contains: 'image' },
      },
    },
    {
      name: 'content',
      type: 'richText',
      label: { en: 'Content', sk: 'Obsah' },
      localized: true,
      editor: createBlockEditor({ noInlineBlocks: true }),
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
    cardSizeField({ defaultValue: 'md' }),
  ],
}
