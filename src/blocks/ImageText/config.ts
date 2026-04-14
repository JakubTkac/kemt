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
      name: 'imageWidth',
      type: 'select',
      label: { en: 'Image Width', sk: 'Šírka obrázka' },
      defaultValue: '25',
      options: [
        { label: '25%', value: '25' },
        { label: '33%', value: '33' },
        { label: '40%', value: '40' },
        { label: '50%', value: '50' },
      ],
      admin: { width: '50%' },
    },
    {
      name: 'content',
      type: 'richText',
      label: { en: 'Content', sk: 'Obsah' },
      localized: true,
      editor: createBlockEditor(),
    },
  ],
}
