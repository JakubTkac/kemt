import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const FormBlock: Block = {
  slug: 'formBlock',
  imageURL: '/blocks/form.svg',
  interfaceName: 'FormBlock',
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      name: 'form',
      type: 'relationship',
      relationTo: 'forms',
      required: true,
    },
    {
      name: 'enableIntro',
      type: 'checkbox',
      label: { en: 'Enable Intro Content', sk: 'Povoliť úvodný obsah' },
    },
    {
      name: 'introContent',
      type: 'richText',
      admin: {
        condition: (_, { enableIntro }) => Boolean(enableIntro),
      },
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: { en: 'Intro Content', sk: 'Úvodný obsah' },
    },
  ],
  graphQL: {
    singularName: 'FormBlock',
  },
  labels: {
    plural: { en: 'Form Blocks', sk: 'Formulárové bloky' },
    singular: { en: 'Form Block', sk: 'Formulárový blok' },
  },
}
