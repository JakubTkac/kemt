import type { Block } from 'payload'
import { styleOptionsNoNone } from '@/utilities/blockStyles'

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
      name: 'displayMode',
      type: 'select',
      label: { en: 'Display Mode', sk: 'Režim zobrazenia' },
      defaultValue: 'grid',
      options: [
        { label: { en: 'Grid with Show More', sk: 'Mriežka so Zobraziť viac' }, value: 'grid' },
        { label: { en: 'Carousel', sk: 'Carousel' }, value: 'carousel' },
      ],
    },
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
          filterOptions: {
            mimeType: { contains: 'image' },
          },
        },
      ],
    },
    {
      name: 'columns',
      type: 'select',
      label: { en: 'Columns per row', sk: 'Stĺpcov na riadok' },
      defaultValue: '3',
      options: [
        { label: '2', value: '2' },
        { label: '3', value: '3' },
        { label: '4', value: '4' },
        { label: '5', value: '5' },
      ],
      admin: {
        condition: (_data, siblingData) => siblingData?.displayMode !== 'carousel',
      },
    },
    {
      name: 'buttonStyle',
      type: 'select',
      label: { en: 'Button Style', sk: 'Štýl tlačidla' },
      defaultValue: 'outline',
      options: [...styleOptionsNoNone],
      admin: {
        condition: (_data, siblingData) => siblingData?.displayMode !== 'carousel',
      },
    },
    {
      name: 'visibleRows',
      type: 'number',
      label: { en: 'Visible Rows', sk: 'Viditeľné riadky' },
      defaultValue: 1,
      min: 1,
      admin: {
        condition: (_data, siblingData) => siblingData?.displayMode !== 'carousel',
        description: {
          en: 'Number of rows to show before "Show More".',
          sk: 'Počet riadkov zobrazených pred tlačidlom "Zobraziť viac".',
        },
      },
    },
  ],
}
