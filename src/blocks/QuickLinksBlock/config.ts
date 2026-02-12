import type { Block } from 'payload'

export const QuickLinksBlock: Block = {
  slug: 'quickLinks',
  interfaceName: 'QuickLinksBlock',
  labels: {
    singular: 'Quick Links',
    plural: 'Quick Links',
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 8,
      labels: {
        singular: 'Link',
        plural: 'Links',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          localized: true,
          label: 'Title',
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          label: 'URL',
        },
        {
          name: 'variant',
          type: 'select',
          required: true,
          defaultValue: 'image',
          options: [
            { label: 'Image Card', value: 'image' },
            { label: 'Text Card', value: 'text' },
          ],
          label: 'Card Variant',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Background Image',
          admin: {
            condition: (_, siblingData) => siblingData?.variant === 'image',
            description: 'Background image for image cards.',
          },
        },
        {
          name: 'description',
          type: 'textarea',
          localized: true,
          label: 'Description',
          admin: {
            condition: (_, siblingData) => siblingData?.variant === 'text',
            description: 'Description text shown on text cards.',
          },
        },
      ],
    },
  ],
}
