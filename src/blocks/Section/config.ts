import type { Block } from 'payload'

import {
  BlocksFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { FileLink } from '@/blocks/FileLink/config'
import { Collapsible } from '@/blocks/Collapsible/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { Image } from '@/blocks/Image/config'

export const Section: Block = {
  slug: 'section',
  imageURL: '/blocks/section.svg',
  interfaceName: 'SectionBlock',
  labels: {
    singular: { en: 'Section', sk: 'Sekcia' },
    plural: { en: 'Sections', sk: 'Sekcie' },
  },
  admin: { group: { en: 'Layout', sk: 'Rozloženie' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: { en: 'Content', sk: 'Obsah' },
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            BlocksFeature({
              blocks: [Image, FileLink, Collapsible, ContactReference, SubjectReference],
            }),
          ]
        },
      }),
    },
  ],
}
