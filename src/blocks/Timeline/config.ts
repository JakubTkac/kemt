import type { Block } from 'payload'

export const Timeline: Block = {
  slug: 'timeline',
  imageURL: '/blocks/timeline.svg',
  interfaceName: 'TimelineBlock',
  labels: {
    singular: { en: 'Timeline', sk: 'Časová os' },
    plural: { en: 'Timelines', sk: 'Časové osi' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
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
        },
      ],
      admin: {
        initCollapsed: true,
      },
    },
  ],
}
