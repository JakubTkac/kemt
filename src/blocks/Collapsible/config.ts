import type { Block } from 'payload'

import {
  BlocksFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  ParagraphFeature,
  lexicalEditor,
  UnderlineFeature,
} from '@payloadcms/richtext-lexical'

import { FileLink } from '@/blocks/FileLink/config'
import { linkableCollections } from '@/fields/linkCollections'

// Dedicated editor for Collapsible content — includes FileLink but NOT Collapsible
// (to avoid infinite recursion since defaultLexical includes Collapsible)
const collapsibleEditor = lexicalEditor({
  features: [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ['h3', 'h4'] }),
    UnderlineFeature(),
    BoldFeature(),
    ItalicFeature(),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
    BlocksFeature({
      blocks: [FileLink],
    }),
    LinkFeature({
      enabledCollections: linkableCollections,
    }),
  ],
})

export const Collapsible: Block = {
  slug: 'collapsible',
  imageURL: '/blocks/collapsible.svg',
  interfaceName: 'CollapsibleBlock',
  labels: {
    singular: { en: 'Collapsible', sk: 'Rozbaľovací blok' },
    plural: { en: 'Collapsibles', sk: 'Rozbaľovacie bloky' },
  },
  admin: { group: { en: 'Text', sk: 'Text' } },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: { en: 'Title', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: { en: 'Content', sk: 'Obsah' },
      editor: collapsibleEditor,
    },
  ],
}
