import type { Block } from 'payload'

export const QuickLinksBlock: Block = {
  slug: 'quickLinks',
  imageURL: '/blocks/quick-links.svg',
  interfaceName: 'QuickLinksBlock',
  labels: {
    singular: { en: 'Quick Links', sk: 'Rýchle odkazy' },
    plural: { en: 'Quick Links', sk: 'Rýchle odkazy' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 8,
      labels: {
        singular: { en: 'Link', sk: 'Odkaz' },
        plural: { en: 'Links', sk: 'Odkazy' },
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          localized: true,
          label: { en: 'Title', sk: 'Názov' },
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          label: 'URL',
        },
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
          admin: {
            condition: (_, siblingData) => siblingData?.variant === 'image',
            description: {
              en: 'Background image for image cards.',
              sk: 'Obrázok na pozadí pre karty s obrázkom.',
            },
          },
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
          label: { en: 'Description', sk: 'Popis' },
          admin: {
            condition: (_, siblingData) => siblingData?.variant === 'text',
            description: {
              en: 'Description text shown on text cards.',
              sk: 'Popis zobrazený na textových kartách.',
            },
          },
        },
      ],
    },
  ],
}
