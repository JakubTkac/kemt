import type { Block } from 'payload'

import { linkGroup } from '../../fields/linkGroup'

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
