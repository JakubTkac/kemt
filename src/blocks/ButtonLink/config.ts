import type { Block } from 'payload'

import { link } from '@/fields/link'

export const ButtonLink: Block = {
  slug: 'buttonLink',
  imageURL: '/blocks/button-link.svg',
  interfaceName: 'ButtonLinkBlock',
  labels: {
    singular: { en: 'Button Link', sk: 'Odkazové tlačidlo' },
    plural: { en: 'Button Links', sk: 'Odkazové tlačidlá' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      name: 'text',
      type: 'text',
      required: true,
      localized: true,
      label: { en: 'Button Text', sk: 'Text tlačidla' },
    },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'full',
      label: { en: 'Width', sk: 'Šírka' },
      options: [
        { label: { en: 'Full Width', sk: 'Celá šírka' }, value: 'full' },
        { label: { en: 'Fit Content', sk: 'Podľa obsahu' }, value: 'auto' },
      ],
    },
    link({ disableLabel: true, appearances: false }),
  ],
}
