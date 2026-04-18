import type { Block } from 'payload'
import { link } from '@/fields/link'
import { cardSizeField } from '@/utilities/cardSizes'

export const CompactCard: Block = {
  slug: 'compactCard',
  imageURL: '/blocks/compact-card.svg',
  interfaceName: 'CompactCardBlock',
  labels: {
    singular: { en: 'Compact Card', sk: 'Kompaktná karta' },
    plural: { en: 'Compact Cards', sk: 'Kompaktné karty' },
  },
  admin: { group: { en: 'Cards', sk: 'Karty' } },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Image', sk: 'Obrázok' },
      filterOptions: {
        mimeType: { contains: 'image' },
      },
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
      type: 'text',
      label: { en: 'Description', sk: 'Popis' },
      localized: true,
    },
    link({
      disableLabel: true,
      appearances: false,
    }),
    cardSizeField({ defaultValue: 'md', withOriginal: true }),
  ],
}
