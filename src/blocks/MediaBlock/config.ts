import type { Block } from 'payload'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  imageURL: '/blocks/media.svg',
  interfaceName: 'MediaBlock',
  labels: {
    singular: { en: 'Media', sk: 'Médiá' },
    plural: { en: 'Media Blocks', sk: 'Mediálne bloky' },
  },
  admin: { group: { en: 'Media & Files', sk: 'Médiá a súbory' } },
  fields: [
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
  ],
}
