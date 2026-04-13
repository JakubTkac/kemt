import type { Block } from 'payload'

import {
  BlocksFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { FileLink } from '@/blocks/FileLink/config'
import { Collapsible } from '@/blocks/Collapsible/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { Image } from '@/blocks/Image/config'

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
      type: 'row',
      fields: [
        {
          name: 'backgroundColor',
          type: 'select',
          label: { en: 'Background Color', sk: 'Farba pozadia' },
          defaultValue: 'lightGray',
          options: [
            { label: { en: 'None', sk: 'Žiadna' }, value: 'none' },
            { label: { en: 'Black', sk: 'Čierna' }, value: 'black' },
            { label: { en: 'Dark Gray', sk: 'Tmavá sivá' }, value: 'darkGray' },
            { label: { en: 'Gold', sk: 'Zlatá' }, value: 'gold' },
            { label: { en: 'Light Gold', sk: 'Svetlá zlatá' }, value: 'lightGold' },
            { label: { en: 'Light Gray', sk: 'Svetlá sivá' }, value: 'lightGray' },
            { label: { en: 'White', sk: 'Biela' }, value: 'white' },
            { label: { en: 'Custom', sk: 'Vlastná' }, value: 'custom' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'customBackgroundColor',
          type: 'text',
          label: { en: 'Custom Color (hex)', sk: 'Vlastná farba (hex)' },
          admin: {
            placeholder: '#333333',
            width: '50%',
            condition: (_, siblingData) => siblingData?.backgroundColor === 'custom',
          },
          validate: (value: string | null | undefined, { siblingData }: { siblingData: Record<string, unknown> }) => {
            if (siblingData?.backgroundColor !== 'custom') return true
            if (!value) return 'Hex color is required when using custom background'
            if (!/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value)) {
              return 'Please enter a valid hex color (e.g. #165EA0)'
            }
            return true
          },
        },
      ],
    },
    {
      name: 'padding',
      type: 'select',
      label: { en: 'Padding', sk: 'Odsadenie' },
      defaultValue: 'default',
      options: [
        { label: { en: 'Default', sk: 'Predvolené' }, value: 'default' },
        { label: { en: 'Small', sk: 'Malé' }, value: 'small' },
        { label: { en: 'Medium', sk: 'Stredné' }, value: 'medium' },
        { label: { en: 'Large', sk: 'Veľké' }, value: 'large' },
        { label: { en: 'Extra Large', sk: 'Extra veľké' }, value: 'xl' },
        { label: { en: 'None', sk: 'Žiadne' }, value: 'none' },
      ],
    },
    {
      name: 'content',
      type: 'richText',
      localized: true,
      label: { en: 'Content', sk: 'Obsah' },
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            FixedToolbarFeature(),
            InlineToolbarFeature(),
            BlocksFeature({
              blocks: [Image, FileLink, Collapsible, ContactReference, SubjectReference],
            }),
          ]
        },
      }),
    },
  ],
}
