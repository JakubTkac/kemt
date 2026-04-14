import type { Block } from 'payload'

import { createBlockEditor } from '@/fields/blockLexical'
import { FileLink } from '@/blocks/FileLink/config'
import { Collapsible } from '@/blocks/Collapsible/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { Image } from '@/blocks/Image/config'
import { styleOptions } from '@/utilities/blockStyles'

export const Container: Block = {
  slug: 'container',
  imageURL: '/blocks/container.svg',
  interfaceName: 'ContainerBlock',
  labels: {
    singular: { en: 'Container', sk: 'Kontajner' },
    plural: { en: 'Containers', sk: 'Kontajnery' },
  },
  admin: { group: { en: 'Layout', sk: 'Rozloženie' } },
  fields: [
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'secondary',
      options: [...styleOptions],
    },
    {
      name: 'padding',
      type: 'select',
      label: { en: 'Padding', sk: 'Odsadenie' },
      defaultValue: 'default',
      options: [
        { label: { en: 'None', sk: 'Žiadne' }, value: 'none' },
        { label: { en: 'Small', sk: 'Malé' }, value: 'sm' },
        { label: { en: 'Default', sk: 'Predvolené' }, value: 'default' },
        { label: { en: 'Large', sk: 'Veľké' }, value: 'lg' },
      ],
    },
    {
      name: 'width',
      type: 'select',
      label: { en: 'Width', sk: 'Šírka' },
      defaultValue: 'contained',
      options: [
        { label: { en: 'Contained', sk: 'Ohraničená' }, value: 'contained' },
        { label: { en: 'Full Width', sk: 'Celá šírka' }, value: 'full' },
      ],
    },
    {
      name: 'rounded',
      type: 'checkbox',
      label: { en: 'Rounded Corners', sk: 'Zaoblené rohy' },
      defaultValue: false,
    },
    {
      name: 'backgroundOverride',
      type: 'select',
      label: { en: 'Background Override', sk: 'Prepísanie pozadia' },
      defaultValue: 'none',
      options: [
        { label: { en: 'None (use style)', sk: 'Žiadne (použiť štýl)' }, value: 'none' },
        { label: { en: 'Black', sk: 'Čierna' }, value: 'black' },
        { label: { en: 'Dark Gray', sk: 'Tmavá sivá' }, value: 'darkGray' },
        { label: { en: 'Gold', sk: 'Zlatá' }, value: 'gold' },
        { label: { en: 'Light Gold', sk: 'Svetlá zlatá' }, value: 'lightGold' },
        { label: { en: 'Light Gray', sk: 'Svetlá sivá' }, value: 'lightGray' },
        { label: { en: 'White', sk: 'Biela' }, value: 'white' },
        { label: { en: 'Custom', sk: 'Vlastná' }, value: 'custom' },
      ],
      admin: {
        description: {
          en: 'Override the background color independently of the style.',
          sk: 'Prepísať farbu pozadia nezávisle od štýlu.',
        },
      },
    },
    {
      name: 'customBackgroundColor',
      type: 'text',
      label: { en: 'Custom Color (hex)', sk: 'Vlastná farba (hex)' },
      admin: {
        placeholder: '#333333',
        condition: (_, siblingData) => siblingData?.backgroundOverride === 'custom',
      },
      validate: (value: string | null | undefined, { siblingData }: { siblingData: Record<string, unknown> }) => {
        if (siblingData?.backgroundOverride !== 'custom') return true
        if (!value) return 'Hex color is required when using custom background'
        if (!/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value)) {
          return 'Please enter a valid hex color (e.g. #165EA0)'
        }
        return true
      },
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: { en: 'Content', sk: 'Obsah' },
      editor: createBlockEditor({
        inlineBlocks: [Image, FileLink, Collapsible, ContactReference, SubjectReference],
      }),
    },
  ],
}
