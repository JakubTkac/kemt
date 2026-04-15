import type { Block } from 'payload'

export const BarList: Block = {
  slug: 'barList',
  imageURL: '/blocks/bar-list.svg',
  interfaceName: 'BarListBlock',
  labels: {
    singular: { en: 'Bar List', sk: 'Pruhový zoznam' },
    plural: { en: 'Bar Lists', sk: 'Pruhové zoznamy' },
  },
  admin: { group: { en: 'Data & Lists', sk: 'Dáta a zoznamy' } },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: { en: 'Items', sk: 'Položky' },
      minRows: 1,
      fields: [
        {
          name: 'label',
          type: 'text',
          label: { en: 'Label', sk: 'Popisok' },
          required: true,
          localized: true,
        },
        {
          type: 'row',
          fields: [
            {
              name: 'width',
              type: 'number',
              label: { en: 'Width (%)', sk: 'Šírka (%)' },
              required: true,
              defaultValue: 100,
              min: 10,
              max: 100,
              admin: {
                width: '50%',
                step: 5,
              },
            },
            {
              name: 'lightness',
              type: 'number',
              label: { en: 'Lightness (%)', sk: 'Svetlosť (%)' },
              required: true,
              defaultValue: 50,
              min: 0,
              max: 100,
              admin: {
                width: '50%',
                step: 5,
                description: {
                  en: '0% = darkest shade, 50% = primary color, 100% = lightest shade',
                  sk: '0% = najtmavší odtieň, 50% = primárna farba, 100% = najsvetlejší odtieň',
                },
              },
            },
          ],
        },
      ],
      admin: {
        initCollapsed: true,
      },
    },
  ],
}
