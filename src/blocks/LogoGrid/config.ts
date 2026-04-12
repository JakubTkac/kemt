import type { Block } from 'payload'

import { link } from '@/fields/link'

export const LogoGrid: Block = {
  slug: 'logoGrid',
  imageURL: '/blocks/logo-grid.svg',
  interfaceName: 'LogoGridBlock',
  labels: {
    singular: { en: 'Logo Grid', sk: 'Mriežka log' },
    plural: { en: 'Logo Grids', sk: 'Mriežky log' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'columns',
          type: 'select',
          label: { en: 'Columns (desktop)', sk: 'Stĺpce (desktop)' },
          defaultValue: '8',
          options: [
            { label: '3', value: '3' },
            { label: '4', value: '4' },
            { label: '5', value: '5' },
            { label: '6', value: '6' },
            { label: '7', value: '7' },
            { label: '8', value: '8' },
          ],
          admin: { width: '33%' },
        },
        {
          name: 'grayscale',
          type: 'checkbox',
          label: { en: 'Grayscale images', sk: 'Obrázky v odtieňoch sivej' },
          defaultValue: true,
          admin: { width: '33%' },
        },
        {
          name: 'showDescriptions',
          type: 'checkbox',
          label: { en: 'Show descriptions', sk: 'Zobraziť popisy' },
          defaultValue: false,
          admin: { width: '33%' },
        },
      ],
    },
    {
      name: 'items',
      type: 'array',
      label: { en: 'Items', sk: 'Položky' },
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Logo / Icon', sk: 'Logo / Ikona' },
          required: true,
        },
        {
          name: 'description',
          type: 'text',
          label: { en: 'Description', sk: 'Popis' },
          localized: true,
          admin: {
            condition: (data) => data?.showDescriptions === true,
          },
        },
        {
          name: 'enableLink',
          type: 'checkbox',
          label: { en: 'Add link', sk: 'Pridať odkaz' },
          defaultValue: false,
        },
        link({
          disableLabel: true,
          appearances: false,
          overrides: {
            admin: {
              condition: (_data, siblingData) => Boolean(siblingData?.enableLink),
              description: {
                en: 'Logo will be clickable',
                sk: 'Logo bude klikateľné',
              },
            },
          },
        }),
      ],
      admin: {
        initCollapsed: true,
      },
    },
  ],
}
