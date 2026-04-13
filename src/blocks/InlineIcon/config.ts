import type { Block } from 'payload'
import { iconField } from '@/fields/iconField'

export const InlineIcon: Block = {
  slug: 'inlineIcon',
  imageURL: '/blocks/inline-icon.svg',
  interfaceName: 'InlineIconBlock',
  labels: {
    singular: { en: 'Icon', sk: 'Ikona' },
    plural: { en: 'Icons', sk: 'Ikony' },
  },
  fields: [
    iconField({ required: true }),
    {
      name: 'size',
      type: 'select',
      label: { en: 'Size', sk: 'Veľkosť' },
      defaultValue: 'md',
      options: [
        { label: { en: 'Small (16px)', sk: 'Malá (16px)' }, value: 'sm' },
        { label: { en: 'Medium (24px)', sk: 'Stredná (24px)' }, value: 'md' },
        { label: { en: 'Large (32px)', sk: 'Veľká (32px)' }, value: 'lg' },
        { label: { en: 'Extra Large (48px)', sk: 'Extra veľká (48px)' }, value: 'xl' },
      ],
    },
    {
      name: 'color',
      type: 'select',
      label: { en: 'Color', sk: 'Farba' },
      defaultValue: 'primary',
      options: [
        { label: { en: 'Primary (Gold)', sk: 'Primárna (Zlatá)' }, value: 'primary' },
        { label: { en: 'Dark', sk: 'Tmavá' }, value: 'dark' },
        { label: { en: 'Muted', sk: 'Tlmená' }, value: 'muted' },
        { label: { en: 'Inherit (text color)', sk: 'Zdedená (farba textu)' }, value: 'inherit' },
      ],
    },
  ],
}
