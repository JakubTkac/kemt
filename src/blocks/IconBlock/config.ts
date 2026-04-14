import type { Block } from 'payload'

import { iconField } from '@/fields/iconField'
import { styleOptions } from '@/utilities/blockStyles'

export const IconBlock: Block = {
  slug: 'iconBlock',
  imageURL: '/blocks/icon-block.svg',
  interfaceName: 'IconBlockBlock',
  labels: {
    singular: { en: 'Icon', sk: 'Ikona' },
    plural: { en: 'Icons', sk: 'Ikony' },
  },
  admin: { group: { en: 'Content', sk: 'Obsah' } },
  fields: [
    iconField({ required: true }),
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'primary',
      options: [...styleOptions],
    },
    {
      name: 'shape',
      type: 'select',
      label: { en: 'Shape', sk: 'Tvar' },
      defaultValue: 'circle',
      options: [
        { label: { en: 'None (bare icon)', sk: 'Žiadny (samotná ikona)' }, value: 'none' },
        { label: { en: 'Circle', sk: 'Kruh' }, value: 'circle' },
        { label: { en: 'Square', sk: 'Štvorec' }, value: 'square' },
        { label: { en: 'Rounded', sk: 'Zaoblený' }, value: 'rounded' },
        { label: { en: 'Diamond', sk: 'Diamant' }, value: 'diamond' },
        { label: { en: 'Hexagon', sk: 'Šesťuholník' }, value: 'hexagon' },
      ],
    },
    {
      name: 'size',
      type: 'select',
      label: { en: 'Size', sk: 'Veľkosť' },
      defaultValue: 'default',
      options: [
        { label: { en: 'Extra Small', sk: 'Extra malá' }, value: 'xs' },
        { label: { en: 'Small', sk: 'Malá' }, value: 'sm' },
        { label: { en: 'Default', sk: 'Predvolená' }, value: 'default' },
        { label: { en: 'Medium', sk: 'Stredná' }, value: 'md' },
        { label: { en: 'Large', sk: 'Veľká' }, value: 'lg' },
        { label: { en: 'Extra Large', sk: 'Extra veľká' }, value: 'xl' },
      ],
    },
  ],
}
