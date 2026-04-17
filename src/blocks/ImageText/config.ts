import type { Block } from 'payload'
import { createBlockEditor } from '@/fields/blockLexical'

export const ImageText: Block = {
  slug: 'imageText',
  imageURL: '/blocks/image-text.svg',
  interfaceName: 'ImageTextBlock',
  labels: {
    singular: { en: 'Image + Text', sk: 'Obrázok + Text' },
    plural: { en: 'Image + Text', sk: 'Obrázok + Text' },
  },
  admin: { group: { en: 'Layout', sk: 'Rozloženie' } },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Image', sk: 'Obrázok' },
      required: true,
      filterOptions: {
        mimeType: { contains: 'image' },
      },
    },
    {
      name: 'imagePosition',
      type: 'select',
      label: { en: 'Image Position', sk: 'Pozícia obrázka' },
      defaultValue: 'left',
      options: [
        { label: { en: 'Left', sk: 'Vľavo' }, value: 'left' },
        { label: { en: 'Right', sk: 'Vpravo' }, value: 'right' },
      ],
      admin: { width: '50%' },
    },
    {
      name: 'imageMinWidth',
      type: 'number',
      label: { en: 'Image Min Width (%)', sk: 'Min. šírka obrázka (%)' },
      defaultValue: 25,
      min: 10,
      max: 80,
      admin: {
        width: '50%',
        step: 5,
        description: {
          en: 'Minimum width of the image column in percent (10-80%).',
          sk: 'Minimálna šírka stĺpca obrázka v percentách (10-80%).',
        },
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'imageWidth',
          type: 'number',
          label: { en: 'Width (px)', sk: 'Šírka (px)' },
          min: 1,
          admin: {
            width: '25%',
            description: {
              en: 'Fixed width. Leave empty for auto.',
              sk: 'Pevná šírka. Nechajte prázdne pre auto.',
            },
          },
        },
        {
          name: 'imageHeight',
          type: 'number',
          label: { en: 'Height (px)', sk: 'Výška (px)' },
          min: 1,
          admin: {
            width: '25%',
            description: {
              en: 'Fixed height. Leave empty for auto.',
              sk: 'Pevná výška. Nechajte prázdne pre auto.',
            },
          },
        },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      label: { en: 'Content', sk: 'Obsah' },
      localized: true,
      editor: createBlockEditor({ noInlineBlocks: true }),
    },
  ],
}
