import type { Block } from 'payload'
import { link } from '@/fields/link'

export const PageLinks: Block = {
  slug: 'pageLinks',
  imageURL: '/blocks/page-links.svg',
  interfaceName: 'PageLinksBlock',
  labels: {
    singular: { en: 'Page Links', sk: 'Odkazy na stránky' },
    plural: { en: 'Page Links', sk: 'Odkazy na stránky' },
  },
  admin: {
    group: { en: 'Interactive', sk: 'Interaktívne' },
  },
  fields: [
    {
      name: 'size',
      type: 'select',
      label: { en: 'Size', sk: 'Veľkosť' },
      defaultValue: 'medium',
      options: [
        { label: { en: 'Extra Small', sk: 'Extra malý' }, value: 'xs' },
        { label: { en: 'Small', sk: 'Malý' }, value: 'small' },
        { label: { en: 'Medium (default)', sk: 'Stredný (predvolený)' }, value: 'medium' },
        { label: { en: 'Large', sk: 'Veľký' }, value: 'large' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      label: { en: 'Links', sk: 'Odkazy' },
      minRows: 1,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          localized: true,
          label: { en: 'Label', sk: 'Nadpis' },
        },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'arrow',
          label: { en: 'Icon', sk: 'Ikona' },
          options: [
            { label: { en: 'Arrow', sk: 'Šípka' }, value: 'arrow' },
            { label: { en: 'External Link', sk: 'Externý odkaz' }, value: 'externalLink' },
            { label: { en: 'Download', sk: 'Stiahnutie' }, value: 'download' },
            { label: { en: 'Chevron', sk: 'Šípka doprava' }, value: 'chevron' },
          ],
        },
        link({ disableLabel: true, appearances: false }),
      ],
    },
  ],
}
