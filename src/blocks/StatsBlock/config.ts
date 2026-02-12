import type { Block } from 'payload'

export const StatsBlock: Block = {
  slug: 'statsBlock',
  interfaceName: 'StatsBlock',
  labels: {
    singular: 'Stats Block',
    plural: 'Stats Blocks',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      localized: true,
      label: 'Heading',
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 6,
      labels: {
        singular: 'Stat',
        plural: 'Stats',
      },
      fields: [
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Icon',
          admin: {
            description: 'SVG or small image displayed in a gold circle.',
          },
        },
        {
          name: 'value',
          type: 'text',
          required: true,
          localized: true,
          label: 'Value',
          admin: {
            description: 'The stat number/value, e.g. "15 350", "42"',
          },
        },
        {
          name: 'description',
          type: 'text',
          required: true,
          localized: true,
          label: 'Description',
          admin: {
            description:
              'Short text below the number, e.g. "študentov už získalo diplom inžiniera"',
          },
        },
      ],
    },
  ],
}
