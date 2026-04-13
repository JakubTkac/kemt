import type { Block } from 'payload'

import { link } from '@/fields/link'
import { linkableCollections } from '@/fields/linkCollections'
import {
  BoldFeature,
  FixedToolbarFeature,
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

const featureCardEditor = lexicalEditor({
  features: [
    ParagraphFeature(),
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

export const FeatureCard: Block = {
  slug: 'featureCard',
  imageURL: '/blocks/feature-card.svg',
  interfaceName: 'FeatureCardBlock',
  labels: {
    singular: { en: 'Feature Card', sk: 'Prezentačná karta' },
    plural: { en: 'Feature Cards', sk: 'Prezentačné karty' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Image', sk: 'Obrázok' },
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      label: { en: 'Content', sk: 'Obsah' },
      localized: true,
      editor: featureCardEditor,
    },
    {
      name: 'enableLink',
      type: 'checkbox',
      label: { en: 'Add link', sk: 'Pridať odkaz' },
      defaultValue: false,
    },
    link({
      disableLabel: true,
      appearances: false,
      overrides: {
        admin: {
          condition: (_data, siblingData) => Boolean(siblingData?.enableLink),
        },
      },
    }),
  ],
}
