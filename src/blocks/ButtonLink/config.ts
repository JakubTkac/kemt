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
      type: 'row',
      fields: [
        {
          name: 'style',
          type: 'select',
          defaultValue: 'outline',
          label: { en: 'Style', sk: 'Štýl' },
          options: [
            { label: { en: 'Outline', sk: 'Obrys' }, value: 'outline' },
            { label: { en: 'Filled (primary)', sk: 'Vyplnený (primárna)' }, value: 'primary' },
            { label: { en: 'Filled (dark)', sk: 'Vyplnený (tmavá)' }, value: 'dark' },
          ],
          admin: { width: '33%' },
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
          admin: { width: '33%' },
        },
        {
          name: 'align',
          type: 'select',
          defaultValue: 'left',
          label: { en: 'Alignment', sk: 'Zarovnanie' },
          options: [
            { label: { en: 'Left', sk: 'Vľavo' }, value: 'left' },
            { label: { en: 'Center', sk: 'Na stred' }, value: 'center' },
            { label: { en: 'Right', sk: 'Vpravo' }, value: 'right' },
          ],
          admin: {
            width: '33%',
            condition: (_, siblingData) => siblingData?.size === 'auto',
          },
        },
      ],
    },
    link({ disableLabel: true, appearances: false }),
  ],
}
