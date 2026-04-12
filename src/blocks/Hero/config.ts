import type { Block } from 'payload'
import {
  lexicalEditor,
  HeadingFeature,
  LinkFeature,
  BoldFeature,
  ItalicFeature,
  UnderlineFeature,
  OrderedListFeature,
  UnorderedListFeature,
  FixedToolbarFeature,
} from '@payloadcms/richtext-lexical'

export const Hero: Block = {
  slug: 'hero',
  imageURL: '/blocks/hero.svg',
  admin: { group: { en: 'Layout', sk: 'Rozloženie' } },
  interfaceName: 'HeroBlock',
  labels: {
    singular: { en: 'Hero', sk: 'Hero' },
    plural: { en: 'Heroes', sk: 'Hero bloky' },
  },
  fields: [
    {
      name: 'slides',
      type: 'array',
      label: { en: 'Slides', sk: 'Snímky' },
      minRows: 1,
      maxRows: 10,
      fields: [
        {
          name: 'content',
          type: 'richText',
          label: { en: 'Content', sk: 'Obsah' },
          localized: true,
          required: true,
          editor: lexicalEditor({
            features: [
              HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3'] }),
              BoldFeature(),
              ItalicFeature(),
              UnderlineFeature(),
              LinkFeature(),
              OrderedListFeature(),
              UnorderedListFeature(),
              FixedToolbarFeature(),
            ],
          }),
        },
        {
          name: 'mediaType',
          type: 'select',
          label: { en: 'Media Type', sk: 'Typ média' },
          options: [
            { label: { en: 'Image', sk: 'Obrázok' }, value: 'image' },
            { label: { en: 'Video', sk: 'Video' }, value: 'video' },
          ],
          defaultValue: 'image',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Image', sk: 'Obrázok' },
          admin: {
            condition: (_, siblingData) => siblingData?.mediaType === 'image',
          },
        },
        {
          name: 'video',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Video', sk: 'Video' },
          admin: {
            condition: (_, siblingData) => siblingData?.mediaType === 'video',
          },
        },
        {
          name: 'videoAutoplay',
          type: 'checkbox',
          label: { en: 'Autoplay video (muted)', sk: 'Automatické prehrávanie videa (bez zvuku)' },
          defaultValue: true,
          admin: {
            condition: (_, siblingData) => siblingData?.mediaType === 'video',
          },
        },
      ],
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/blocks/Hero/RowLabel#RowLabel',
        },
      },
    },
  ],
}
