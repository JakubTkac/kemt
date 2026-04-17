import type { Block } from 'payload'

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
    {
      name: 'link',
      type: 'group',
      label: { en: 'Link', sk: 'Odkaz' },
      fields: [
        {
          name: 'type',
          type: 'select',
          defaultValue: 'custom',
          options: [
            { label: { en: 'Internal Page', sk: 'Interná stránka' }, value: 'reference' },
            { label: { en: 'Custom URL', sk: 'Vlastná URL' }, value: 'custom' },
          ],
        },
        {
          name: 'reference',
          type: 'relationship',
          relationTo: ['pages', 'articles'],
          label: { en: 'Page', sk: 'Stránka' },
          admin: { condition: (_, siblingData) => siblingData?.type === 'reference' },
        },
        {
          name: 'url',
          type: 'text',
          label: { en: 'URL', sk: 'URL' },
          admin: { condition: (_, siblingData) => !siblingData?.type || siblingData?.type === 'custom' },
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: { en: 'Open in new tab', sk: 'Otvoriť v novom okne' },
        },
      ],
    },
  ],
}
