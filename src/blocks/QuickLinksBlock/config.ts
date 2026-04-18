import type { Block } from 'payload'
import { link } from '@/fields/link'
import { styleOptionsNoNone } from '@/utilities/blockStyles'
import { cardSizeField } from '@/utilities/cardSizes'

export const QuickLinksBlock: Block = {
  slug: 'quickLinks',
  imageURL: '/blocks/quick-links.svg',
  interfaceName: 'QuickLinksBlock',
  labels: {
    singular: { en: 'Quick Link', sk: 'Rýchly odkaz' },
    plural: { en: 'Quick Links', sk: 'Rýchle odkazy' },
  },
  admin: { group: { en: 'Cards', sk: 'Karty' } },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      label: { en: 'Title', sk: 'Názov' },
    },
    link({
      disableLabel: true,
      appearances: false,
    }),
    {
      name: 'variant',
      type: 'select',
      required: true,
      defaultValue: 'image',
      options: [
        { label: { en: 'Image Card', sk: 'Karta s obrázkom' }, value: 'image' },
        { label: { en: 'Text Card', sk: 'Textová karta' }, value: 'text' },
      ],
      label: { en: 'Card Variant', sk: 'Variant karty' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Background Image', sk: 'Obrázok na pozadí' },
      filterOptions: {
        mimeType: { contains: 'image' },
      },
      admin: {
        condition: (_, siblingData) => siblingData?.variant === 'image',
      },
    },
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'secondary',
      options: [...styleOptionsNoNone],
      admin: {
        condition: (_, siblingData) => siblingData?.variant === 'text',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
      label: { en: 'Description', sk: 'Popis' },
      admin: {
        condition: (_, siblingData) => siblingData?.variant === 'text',
      },
    },
    cardSizeField({
      defaultValue: 'original',
      withOriginal: true,
      description: {
        en: 'Image variant: "Original" lets the image dictate height (default). Sm/Md/Lg crop to fixed heights. Text variant: controls card min-height.',
        sk: 'Variant s obrázkom: "Originál" necháva výšku diktovať obrázku (predvolené). Sm/Md/Lg orežú na pevnú výšku. Textový variant: ovláda min. výšku karty.',
      },
    }),
  ],
}
