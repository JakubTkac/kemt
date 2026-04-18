import type { Block } from 'payload'

import { link } from '@/fields/link'
import { cardSizeField } from '@/utilities/cardSizes'

export const ImageLink: Block = {
  slug: 'imageLink',
  imageURL: '/blocks/image-link.svg',
  interfaceName: 'ImageLinkBlock',
  labels: {
    singular: { en: 'Image Link', sk: 'Obrázkový odkaz' },
    plural: { en: 'Image Links', sk: 'Obrázkové odkazy' },
  },
  admin: { group: { en: 'Cards', sk: 'Karty' } },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Background Image', sk: 'Obrázok pozadia' },
      required: true,
      filterOptions: {
        mimeType: { contains: 'image' },
      },
    },
    {
      name: 'title',
      type: 'text',
      label: { en: 'Title', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    link({
      disableLabel: true,
      appearances: false,
    }),
    cardSizeField({ defaultValue: 'md', withOriginal: true }),
  ],
}
