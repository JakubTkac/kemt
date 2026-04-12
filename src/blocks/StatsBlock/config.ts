import type { Block } from 'payload'

export const StatsBlock: Block = {
  slug: 'statsBlock',
  imageURL: '/blocks/stats.svg',
  interfaceName: 'StatsBlock',
  labels: {
    singular: { en: 'Stats Block', sk: 'Blok štatistík' },
    plural: { en: 'Stats Blocks', sk: 'Bloky štatistík' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      localized: true,
      label: { en: 'Heading', sk: 'Nadpis' },
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 6,
      labels: {
        singular: { en: 'Stat', sk: 'Štatistika' },
        plural: { en: 'Stats', sk: 'Štatistiky' },
      },
      fields: [
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: { en: 'Icon', sk: 'Ikona' },
          admin: {
            description: {
              en: 'SVG or small image displayed in a gold circle.',
              sk: 'SVG alebo malý obrázok zobrazený v zlatom kruhu.',
            },
          },
        },
        {
          name: 'value',
          type: 'text',
          required: true,
          localized: true,
          label: { en: 'Value', sk: 'Hodnota' },
          admin: {
            description: {
              en: 'The stat number/value, e.g. "15 350", "42"',
              sk: 'Číslo/hodnota štatistiky, napr. "15 350", "42"',
            },
          },
        },
        {
          name: 'description',
          type: 'text',
          required: true,
          localized: true,
          label: { en: 'Description', sk: 'Popis' },
          admin: {
            description: {
              en: 'Short text below the number, e.g. "študentov už získalo diplom inžiniera"',
              sk: 'Krátky text pod číslom, napr. "študentov už získalo diplom inžiniera"',
            },
          },
        },
      ],
    },
  ],
}
