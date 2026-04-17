import type { Block } from 'payload'

export const Image: Block = {
  slug: 'image',
  imageURL: '/blocks/image.svg',
  interfaceName: 'ImageBlock',
  labels: {
    singular: { en: 'Image', sk: 'Obrázok' },
    plural: { en: 'Images', sk: 'Obrázky' },
  },
  admin: { group: { en: 'Media & Files', sk: 'Médiá a súbory' } },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      filterOptions: {
        mimeType: { contains: 'image' },
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'width',
          type: 'number',
          label: { en: 'Width (px)', sk: 'Šírka (px)' },
          min: 1,
          admin: {
            width: '25%',
            description: {
              en: 'Custom display width. Leave empty for original size.',
              sk: 'Vlastná šírka zobrazenia. Nechajte prázdne pre pôvodnú veľkosť.',
            },
          },
        },
        {
          name: 'height',
          type: 'number',
          label: { en: 'Height (px)', sk: 'Výška (px)' },
          min: 1,
          admin: {
            width: '25%',
            description: {
              en: 'Custom display height. Leave empty for original size.',
              sk: 'Vlastná výška zobrazenia. Nechajte prázdne pre pôvodnú veľkosť.',
            },
          },
        },
        {
          name: 'alignment',
          type: 'select',
          label: { en: 'Alignment', sk: 'Zarovnanie' },
          defaultValue: 'center',
          options: [
            { label: { en: 'Left', sk: 'Vľavo' }, value: 'left' },
            { label: { en: 'Center', sk: 'Na stred' }, value: 'center' },
            { label: { en: 'Right', sk: 'Vpravo' }, value: 'right' },
          ],
          admin: { width: '25%' },
        },
      ],
    },
  ],
}
