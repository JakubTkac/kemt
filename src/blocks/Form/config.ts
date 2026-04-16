import type { Block } from 'payload'

import { createBlockEditor } from '@/fields/blockLexical'

export const FormBlock: Block = {
  slug: 'formBlock',
  imageURL: '/blocks/form.svg',
  interfaceName: 'FormBlock',
  admin: { group: { en: 'Text', sk: 'Text' } },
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
      editor: createBlockEditor({ headings: ['h1', 'h2', 'h3', 'h4'], noInlineBlocks: true }),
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
