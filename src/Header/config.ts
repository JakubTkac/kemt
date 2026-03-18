import type { GlobalConfig } from 'payload'
import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  admin: {
    group: { en: 'Layout', sk: 'Rozloženie' },
    livePreview: {
      url: ({ locale }) => {
        return `${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}?locale=${locale?.code || 'sk'}`
      },
    },
  },
  fields: [
    {
      type: 'group',
      name: 'logo',
      label: { en: 'Logo', sk: 'Logo' },
      fields: [
        {
          name: 'desktop',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Desktop Logo', sk: 'Logo pre počítač' },
          required: true,
          localized: true,
        },
        {
          name: 'mobile',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Mobile Logo', sk: 'Logo pre mobil' },
          required: true,
          localized: true,
        },
        {
          name: 'textFull',
          type: 'text',
          label: { en: 'Logo Text (Desktop)', sk: 'Text loga (počítač)' },
          defaultValue: 'Fakulta elektrotechniky a informatiky',
          localized: true,
        },
        {
          name: 'textShort',
          type: 'text',
          label: { en: 'Logo Text (Mobile)', sk: 'Text loga (mobil)' },
          defaultValue: 'FEI',
          localized: true,
        },
      ],
    },
    {
      type: 'group',
      name: 'studyLink',
      label: { en: 'Study Link (External)', sk: 'Odkaz na štúdium (externý)' },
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
      label: { en: 'Search Label', sk: 'Popis vyhľadávania' },
      defaultValue: 'Hľadať',
      localized: true,
    },
    {
      name: 'closeSearchLabel',
      type: 'text',
      label: { en: 'Close Search Label', sk: 'Popis zatvorenia vyhľadávania' },
      defaultValue: 'Zatvoriť vyhľadávanie',
      localized: true,
    },
    {
      name: 'menuLabel',
      type: 'text',
      label: { en: 'Menu Label', sk: 'Popis menu' },
      defaultValue: 'Menu',
      localized: true,
    },
    {
      name: 'closeMenuLabel',
      type: 'text',
      label: { en: 'Close Menu Label', sk: 'Popis zatvorenia menu' },
      defaultValue: 'Zavrieť',
      localized: true,
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}
