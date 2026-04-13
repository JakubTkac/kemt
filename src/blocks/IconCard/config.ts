import type { Block } from 'payload'

import { linkableCollections } from '@/fields/linkCollections'
import {
  BoldFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  ParagraphFeature,
  UnderlineFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

const iconCardEditor = lexicalEditor({
  features: [
    ParagraphFeature(),
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
    LinkFeature({
      enabledCollections: linkableCollections,
    }),
  ],
})

export const IconCard: Block = {
  slug: 'iconCard',
  imageURL: '/blocks/icon-card.svg',
  interfaceName: 'IconCardBlock',
  labels: {
    singular: { en: 'Icon Card', sk: 'Ikonová karta' },
    plural: { en: 'Icon Cards', sk: 'Ikonové karty' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Icon', sk: 'Ikona' },
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      label: { en: 'Content', sk: 'Obsah' },
      localized: true,
      editor: iconCardEditor,
    },
  ],
}
