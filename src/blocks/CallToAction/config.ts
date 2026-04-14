import type { Block } from 'payload'

import { linkGroup } from '../../fields/linkGroup'
import { styleOptions } from '@/utilities/blockStyles'

export const CallToAction: Block = {
  slug: 'cta',
  imageURL: '/blocks/cta.svg',
  interfaceName: 'CallToActionBlock',
  admin: { group: { en: 'Text', sk: 'Text' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    {
      name: 'description',
      type: 'textarea',
      label: { en: 'Description', sk: 'Popis' },
      localized: true,
    },
    {
      name: 'accentColor',
      type: 'select',
      label: { en: 'Accent Color', sk: 'Farba akcentu' },
      defaultValue: 'none',
      options: [...styleOptions],
      admin: {
        description: {
          en: 'Color of the left border and bottom line.',
          sk: 'Farba ľavého okraja a spodnej čiary.',
        },
      },
    },
    linkGroup({
      appearances: ['default', 'outline'],
      overrides: {
        maxRows: 4,
      },
    }),
  ],
  labels: {
    plural: { en: 'Calls to Action', sk: 'Výzvy na akciu' },
    singular: { en: 'Call to Action', sk: 'Výzva na akciu' },
  },
}
