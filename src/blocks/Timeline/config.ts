import type { Block } from 'payload'

const dotStyleOptions = [
  { label: { en: 'Dark', sk: 'Tmavý' }, value: 'dark' },
  { label: { en: 'Primary', sk: 'Primárny' }, value: 'primary' },
  { label: { en: 'Secondary', sk: 'Sekundárny' }, value: 'secondary' },
  { label: { en: 'Outline', sk: 'Obrys' }, value: 'outline' },
  { label: { en: 'Outline Primary', sk: 'Obrys primárny' }, value: 'outlinePrimary' },
]

export const Timeline: Block = {
  slug: 'timeline',
  imageURL: '/blocks/timeline.svg',
  interfaceName: 'TimelineBlock',
  labels: {
    singular: { en: 'Timeline', sk: 'Časová os' },
    plural: { en: 'Timelines', sk: 'Časové osi' },
  },
  admin: { group: { en: 'Data & Lists', sk: 'Dáta a zoznamy' } },
  fields: [
    {
      name: 'items',
      type: 'array',
      label: { en: 'Milestones', sk: 'Míľniky' },
      minRows: 2,
      fields: [
        {
          name: 'label',
          type: 'text',
          label: { en: 'Label', sk: 'Popisok' },
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'dotStyle',
          type: 'select',
          label: { en: 'Dot Style', sk: 'Štýl bodky' },
          defaultValue: 'dark',
          options: dotStyleOptions,
          admin: { width: '50%' },
        },
      ],
      admin: {
        initCollapsed: true,
      },
    },
  ],
}
