import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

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
      ],
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
      label: false,
      required: true,
    },
  ],
}
