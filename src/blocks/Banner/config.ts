import type { Block } from 'payload'

import { createBlockEditor } from '@/fields/blockLexical'

export const Banner: Block = {
  slug: 'banner',
  imageURL: '/blocks/banner.svg',
  interfaceName: 'BannerBlock',
  labels: {
    singular: { en: 'Banner', sk: 'Banner' },
    plural: { en: 'Banners', sk: 'Bannery' },
  },
  admin: { group: { en: 'Text', sk: 'Text' } },
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'info',
      options: [
        { label: { en: 'Info', sk: 'Informácia' }, value: 'info' },
        { label: { en: 'Warning', sk: 'Upozornenie' }, value: 'warning' },
        { label: { en: 'Error', sk: 'Chyba' }, value: 'error' },
        { label: { en: 'Success', sk: 'Úspech' }, value: 'success' },
        { label: { en: 'Dark', sk: 'Tmavý' }, value: 'dark' },
        { label: { en: 'Primary', sk: 'Primárny' }, value: 'primary' },
        { label: { en: 'Primary Light', sk: 'Svetlý primárny' }, value: 'primaryLight' },
        { label: { en: 'Secondary', sk: 'Sekundárny' }, value: 'secondary' },
        { label: { en: 'Outline', sk: 'Obrys' }, value: 'outline' },
        { label: { en: 'Outline Primary', sk: 'Obrys primárny' }, value: 'outlinePrimary' },
      ],
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      editor: createBlockEditor({ noInlineBlocks: true }),
      label: false,
      required: true,
    },
  ],
}
