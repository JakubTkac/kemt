import type { Block } from 'payload'

import {
  BlocksFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnderlineFeature,
  UnorderedListFeature,
  TextStateFeature,
  defaultColors,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { FileLink } from '@/blocks/FileLink/config'
import { Image } from '@/blocks/Image/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { linkableCollections } from '@/fields/linkCollections'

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
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Image', sk: 'Obrázok' },
      admin: {
        description: {
          en: 'Optional image displayed in the header (e.g. flag, icon)',
          sk: 'Voliteľný obrázok zobrazený v hlavičke (napr. vlajka, ikona)',
        },
      },
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: { en: 'Content', sk: 'Obsah' },
      // Full editor matching Section — all formatting + inline blocks
      // Does NOT include Collapsible itself (prevents recursion)
      editor: lexicalEditor({
        features: [
          ParagraphFeature(),
          HeadingFeature({ enabledHeadingSizes: ['h3', 'h4'] }),
          UnderlineFeature(),
          BoldFeature(),
          ItalicFeature(),
          TextStateFeature({
            state: {
              color: defaultColors.text,
              background: defaultColors.background,
            },
          }),
          UnorderedListFeature(),
          OrderedListFeature(),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
          BlocksFeature({
            blocks: [Image, FileLink, ContactReference, SubjectReference],
          }),
          LinkFeature({
            enabledCollections: linkableCollections,
          }),
        ],
      }),
    },
  ],
}
