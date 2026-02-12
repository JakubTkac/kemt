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
  interfaceName: 'HeroBlock',
  labels: {
    singular: 'Hero',
    plural: 'Heroes',
  },
  fields: [
    {
      name: 'slides',
      type: 'array',
      label: 'Slides',
      minRows: 1,
      maxRows: 10,
      fields: [
        {
          name: 'content',
          type: 'richText',
          label: 'Content',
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
          label: 'Media Type',
          options: [
            { label: 'Image', value: 'image' },
            { label: 'Video', value: 'video' },
          ],
          defaultValue: 'image',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Image',
          admin: {
            condition: (_, siblingData) => siblingData?.mediaType === 'image',
          },
        },
        {
          name: 'video',
          type: 'upload',
          relationTo: 'media',
          label: 'Video',
          admin: {
            condition: (_, siblingData) => siblingData?.mediaType === 'video',
          },
        },
        {
          name: 'videoAutoplay',
          type: 'checkbox',
          label: 'Autoplay video (muted)',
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
