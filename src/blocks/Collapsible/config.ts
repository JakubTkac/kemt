import type { Block } from 'payload'

import {
  BlocksFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { FileLink } from '@/blocks/FileLink/config'

export const Collapsible: Block = {
  slug: 'collapsible',
  interfaceName: 'CollapsibleBlock',
  labels: {
    singular: 'Collapsible',
    plural: 'Collapsibles',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Title',
      required: true,
      localized: true,
    },
    {
      name: 'content',
      type: 'richText',
      label: 'Content',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            BlocksFeature({
              blocks: [FileLink],
            }),
          ]
        },
      }),
    },
  ],
}
