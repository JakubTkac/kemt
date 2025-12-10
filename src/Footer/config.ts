import type { GlobalConfig } from 'payload'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  admin: {
    livePreview: {
      url: ({ locale }) => {
        return `${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}?locale=${locale?.code || 'sk'}`
      },
    },
  },
  fields: [
    // Top Section - Logo and Title
    {
      type: 'group',
      name: 'branding',
      label: 'Branding',
      fields: [
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'title',
          type: 'textarea',
          localized: true,
          defaultValue: 'Fakulta elektrotechniky a informatiky\nTechnickej univerzity v Košiciach',
        },
      ],
    },
    // Social Links
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Social Links',
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'RSS', value: 'rss' },
            { label: 'X (Twitter)', value: 'twitter' },
          ],
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
      maxRows: 10,
    },
    // Link Columns
    {
      name: 'columns',
      type: 'array',
      label: 'Footer Columns',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'type',
          type: 'select',
          options: [
            { label: 'Links', value: 'links' },
            { label: 'Text Content', value: 'text' },
          ],
          defaultValue: 'links',
          required: true,
        },
        {
          name: 'links',
          type: 'array',
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'links',
          },
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
              localized: true,
            },
            {
              name: 'url',
              type: 'text',
              required: true,
            },
          ],
        },
        {
          name: 'content',
          type: 'textarea',
          localized: true,
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'text',
            description: 'Use line breaks to separate sections',
          },
        },
      ],
      maxRows: 6,
    },
    // Bottom Section
    {
      type: 'group',
      name: 'bottom',
      label: 'Bottom Section',
      fields: [
        {
          name: 'copyright',
          type: 'text',
          localized: true,
          defaultValue: '© 2025 Technická univerzita v Košiciach, všetky práva sú vyhradené.',
        },
        {
          name: 'links',
          type: 'array',
          label: 'Bottom Links',
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
              localized: true,
            },
            {
              name: 'url',
              type: 'text',
              required: true,
            },
          ],
          maxRows: 5,
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
