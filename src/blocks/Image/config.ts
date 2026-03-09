import type { Block } from 'payload'

export const Image: Block = {
  slug: 'image',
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
    },
  ],
}
