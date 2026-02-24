import type { Block } from 'payload'

export const Gallery: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  labels: {
    singular: 'Gallery',
    plural: 'Galleries',
  },
  fields: [
    {
      name: 'images',
      type: 'array',
      label: 'Images',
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
      label: 'Visible Rows',
      defaultValue: 1,
      min: 1,
      admin: {
        description: 'Number of rows (3 images each) to show before "Show More". Default: 1.',
      },
    },
  ],
}
