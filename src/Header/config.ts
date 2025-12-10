import type { GlobalConfig } from 'payload'
import { link } from '@/fields/link'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  admin: {
    livePreview: {
      url: ({ data, locale }) => {
        return `${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}?locale=${locale?.code || 'sk'}`
      },
    },
  },
  fields: [
    {
      type: 'group',
      name: 'logo',
      label: 'Logo',
      fields: [
        {
          name: 'desktop',
          type: 'upload',
          relationTo: 'media',
          label: 'Desktop Logo',
          required: true,
        },
        {
          name: 'mobile',
          type: 'upload',
          relationTo: 'media',
          label: 'Mobile Logo',
          required: true,
        },
        {
          name: 'textFull',
          type: 'text',
          label: 'Logo Text (Desktop)',
          defaultValue: 'Fakulta elektrotechniky a informatiky',
          localized: true,
          required: true,
        },
        {
          name: 'textShort',
          type: 'text',
          label: 'Logo Text (Mobile)',
          defaultValue: 'FEI',
          localized: true,
          required: true,
        },
      ],
    },
    {
      type: 'group',
      name: 'studyLink',
      label: 'Study Link (External)',
      fields: [
        {
          name: 'label',
          type: 'text',
          defaultValue: 'Študuj na FEI',
          localized: true,
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'searchLabel',
      type: 'text',
      label: 'Search Label',
      defaultValue: 'Hľadať',
      localized: true,
    },
    {
      name: 'menuLabel',
      type: 'text',
      label: 'Menu Label',
      defaultValue: 'Menu',
      localized: true,
    },
    {
      name: 'closeMenuLabel',
      type: 'text',
      label: 'Close Menu Label',
      defaultValue: 'Zavrieť',
      localized: true,
    },
    {
      name: 'navItems',
      type: 'array',
      label: 'Menu Items',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          localized: true,
        },
        {
          name: 'type',
          type: 'select',
          options: [
            { label: 'Direct Link', value: 'link' },
            { label: 'Expandable Menu', value: 'expandable' },
          ],
          defaultValue: 'link',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'link',
          },
        },
        {
          name: 'children',
          type: 'array',
          label: 'Submenu Items',
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'expandable',
          },
          fields: [
            {
              name: 'label',
              type: 'text',
              required: true,
              localized: true,
            },
            {
              name: 'type',
              type: 'select',
              options: [
                { label: 'Direct Link', value: 'link' },
                { label: 'Section with Links', value: 'section' },
              ],
              defaultValue: 'link',
              required: true,
            },
            {
              name: 'url',
              type: 'text',
              admin: {
                condition: (_, siblingData) => siblingData?.type === 'link',
              },
            },
            {
              name: 'links',
              type: 'array',
              label: 'Section Links',
              admin: {
                condition: (_, siblingData) => siblingData?.type === 'section',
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
          ],
        },
      ],
      maxRows: 10,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
