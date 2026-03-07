import type { Block } from 'payload'

export const Section: Block = {
  slug: 'section',
  interfaceName: 'SectionBlock',
  labels: {
    singular: { en: 'Section', sk: 'Sekcia' },
    plural: { en: 'Sections', sk: 'Sekcie' },
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: { en: 'Content', sk: 'Obsah' },
    },
  ],
}
