import type { Block } from 'payload'

import { link } from '@/fields/link'
import { linkableCollections } from '@/fields/linkCollections'
import {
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

const noticeCardEditor = lexicalEditor({
  features: [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ['h3', 'h4'] }),
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),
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
    LinkFeature({
      enabledCollections: linkableCollections,
    }),
  ],
})

export const NoticeCard: Block = {
  slug: 'noticeCard',
  imageURL: '/blocks/notice-card.svg',
  interfaceName: 'NoticeCardBlock',
  labels: {
    singular: { en: 'Notice Card', sk: 'Oznamovacia karta' },
    plural: { en: 'Notice Cards', sk: 'Oznamovacie karty' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      name: 'cards',
      type: 'array',
      label: { en: 'Cards', sk: 'Karty' },
      minRows: 1,
      maxRows: 4,
      labels: {
        singular: { en: 'Card', sk: 'Karta' },
        plural: { en: 'Cards', sk: 'Karty' },
      },
      fields: [
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Icon', sk: 'Ikona' },
        },
        {
          name: 'content',
          type: 'richText',
          label: { en: 'Content', sk: 'Obsah' },
          localized: true,
          editor: noticeCardEditor,
        },
        {
          name: 'enableLink',
          type: 'checkbox',
          label: { en: 'Add link', sk: 'Pridať odkaz' },
          defaultValue: false,
        },
        link({
          disableLabel: false,
          appearances: false,
          overrides: {
            admin: {
              condition: (_data, siblingData) => Boolean(siblingData?.enableLink),
            },
          },
        }),
      ],
    },
  ],
}
