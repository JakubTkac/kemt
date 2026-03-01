import type { GlobalConfig } from 'payload'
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
      name: 'closeSearchLabel',
      type: 'text',
      label: 'Close Search Label',
      defaultValue: 'Zatvoriť vyhľadávanie',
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
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
