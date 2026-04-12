import type { Block, Field } from 'payload'

import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { link } from '@/fields/link'
import { FileLink } from '@/blocks/FileLink/config'
import { Collapsible } from '@/blocks/Collapsible/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { Image } from '@/blocks/Image/config'

const columnFields: Field[] = [
  {
    name: 'size',
    type: 'select',
    defaultValue: 'oneThird',
    options: [
      {
        label: { en: 'One Third', sk: 'Jedna tretina' },
        value: 'oneThird',
      },
      {
        label: { en: 'Half', sk: 'Polovica' },
        value: 'half',
      },
      {
        label: { en: 'Two Thirds', sk: 'Dve tretiny' },
        value: 'twoThirds',
      },
      {
        label: { en: 'Full', sk: 'Celá šírka' },
        value: 'full',
      },
    ],
  },
  {
    name: 'richText',
    type: 'richText',
    localized: true,
    editor: lexicalEditor({
      features: ({ rootFeatures }) => {
        return [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
          BlocksFeature({
            blocks: [Image, FileLink, Collapsible, ContactReference, SubjectReference],
          }),
        ]
      },
    }),
    label: false,
  },
  {
    name: 'enableLink',
    type: 'checkbox',
  },
  link({
    overrides: {
      admin: {
        condition: (_data, siblingData) => {
          return Boolean(siblingData?.enableLink)
        },
      },
    },
  }),
]

export const Content: Block = {
  slug: 'content',
  imageURL: '/blocks/content.svg',
  interfaceName: 'ContentBlock',
  labels: {
    singular: { en: 'Content', sk: 'Obsah' },
    plural: { en: 'Content Blocks', sk: 'Obsahové bloky' },
  },
  admin: { group: { en: 'Layout', sk: 'Rozloženie' } },
  fields: [
    {
      name: 'columns',
      type: 'array',
      admin: {
        initCollapsed: true,
      },
      fields: columnFields,
    },
  ],
}
