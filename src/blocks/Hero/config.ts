import type { Block } from 'payload'
import { createBlockEditor } from '@/fields/blockLexical'
import { styleOptions } from '@/utilities/blockStyles'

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
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'primary',
      options: [...styleOptions],
    },
    {
      name: 'width',
      type: 'select',
      label: { en: 'Width', sk: 'Šírka' },
      defaultValue: 'full',
      options: [
        { label: { en: 'Full Width', sk: 'Plná šírka' }, value: 'full' },
        { label: { en: 'Contained', sk: 'Obmedzená' }, value: 'contained' },
      ],
    },
    {
      name: 'padding',
      type: 'select',
      label: { en: 'Padding', sk: 'Odsadenie' },
      defaultValue: 'none',
      options: [
        { label: { en: 'None (edge-to-edge)', sk: 'Žiadne (od kraja po kraj)' }, value: 'none' },
        { label: { en: 'Small', sk: 'Malé' }, value: 'sm' },
        { label: { en: 'Default', sk: 'Predvolené' }, value: 'default' },
        { label: { en: 'Large', sk: 'Veľké' }, value: 'lg' },
      ],
    },
    {
      name: 'height',
      type: 'select',
      label: { en: 'Height', sk: 'Výška' },
      defaultValue: 'default',
      options: [
        { label: { en: 'Compact', sk: 'Kompaktná' }, value: 'compact' },
        { label: { en: 'Default', sk: 'Predvolená' }, value: 'default' },
        { label: { en: 'Tall', sk: 'Vysoká' }, value: 'tall' },
      ],
    },
    {
      name: 'autoCycle',
      type: 'checkbox',
      label: { en: 'Auto-cycle slides', sk: 'Automatické striedanie snímkov' },
      defaultValue: false,
    },
    {
      name: 'autoCycleInterval',
      type: 'number',
      label: { en: 'Cycle interval (seconds)', sk: 'Interval striedania (sekundy)' },
      defaultValue: 6,
      min: 2,
      max: 30,
      admin: {
        condition: (_, siblingData) => siblingData?.autoCycle === true,
      },
    },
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
          editor: createBlockEditor({ headings: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] }),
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
          filterOptions: {
            mimeType: { contains: 'image' },
          },
          admin: {
            condition: (_, siblingData) => siblingData?.mediaType === 'image',
          },
        },
        {
          name: 'video',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Video', sk: 'Video' },
          filterOptions: {
            mimeType: { contains: 'video' },
          },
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
