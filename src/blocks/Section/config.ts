import type { Block } from 'payload'

import { createBlockEditor } from '@/fields/blockLexical'
import { styleOptions } from '@/utilities/blockStyles'

export const Section: Block = {
  slug: 'section',
  imageURL: '/blocks/section.svg',
  interfaceName: 'SectionBlock',
  labels: {
    singular: { en: 'Section', sk: 'Sekcia' },
    plural: { en: 'Sections', sk: 'Sekcie' },
  },
  admin: { group: { en: 'Layout', sk: 'Rozloženie' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'none',
      options: [...styleOptions],
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: { en: 'Content', sk: 'Obsah' },
      editor: createBlockEditor(),
    },
  ],
}
