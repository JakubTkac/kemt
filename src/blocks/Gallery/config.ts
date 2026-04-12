import type { Block } from 'payload'

export const Gallery: Block = {
  slug: 'gallery',
  imageURL: '/blocks/gallery.svg',
  interfaceName: 'GalleryBlock',
  labels: {
    singular: { en: 'Gallery', sk: 'Galéria' },
    plural: { en: 'Galleries', sk: 'Galérie' },
  },
  admin: { group: { en: 'Layout', sk: 'Rozloženie' } },
  fields: [
    {
      name: 'images',
      type: 'array',
      label: { en: 'Images', sk: 'Obrázky' },
      required: true,
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'visibleRows',
      type: 'number',
      label: { en: 'Visible Rows', sk: 'Viditeľné riadky' },
      defaultValue: 1,
      min: 1,
      admin: {
        description: {
          en: 'Number of rows (3 images each) to show before "Show More". Default: 1.',
          sk: 'Počet riadkov (3 obrázky každý) zobrazených pred tlačidlom "Zobraziť viac". Predvolene: 1.',
        },
      },
    },
  ],
}
