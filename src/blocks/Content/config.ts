import type { Block, Field } from 'payload'

import { createBlockEditor } from '@/fields/blockLexical'
import { FileLink } from '@/blocks/FileLink/config'
import { Collapsible } from '@/blocks/Collapsible/config'
import { ContactReference } from '@/blocks/ContactReference/config'
import { SubjectReference } from '@/blocks/SubjectReference/config'
import { Image } from '@/blocks/Image/config'
import { styleOptions } from '@/utilities/blockStyles'

const columnFields: Field[] = [
  {
    name: 'size',
    type: 'select',
    defaultValue: 'oneThird',
    options: [
      {
        label: { en: 'One Quarter', sk: 'Jedna štvrtina' },
        value: 'oneQuarter',
      },
      {
        label: { en: 'One Third', sk: 'Jedna tretina' },
        value: 'oneThird',
      },
      {
        label: { en: 'Half', sk: 'Polovica' },
        value: 'half',
      },
      {
        label: { en: 'Two Thirds', sk: 'Dve tretiny' },
        value: 'twoThirds',
      },
      {
        label: { en: 'Three Quarters', sk: 'Tri štvrtiny' },
        value: 'threeQuarters',
      },
      {
        label: { en: 'Full', sk: 'Celá šírka' },
        value: 'full',
      },
    ],
  },
  {
    name: 'richText',
    type: 'richText',
    localized: true,
    editor: createBlockEditor({
      inlineBlocks: [Image, FileLink, Collapsible, ContactReference, SubjectReference],
    }),
    label: false,
  },
]

export const Content: Block = {
  slug: 'content',
  imageURL: '/blocks/content.svg',
  interfaceName: 'ContentBlock',
  labels: {
    singular: { en: 'Content', sk: 'Obsah' },
    plural: { en: 'Content Blocks', sk: 'Obsahové bloky' },
  },
  admin: { group: { en: 'Layout', sk: 'Rozloženie' } },
  fields: [
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'none',
      options: [...styleOptions],
    },
    {
      name: 'padding',
      type: 'select',
      label: { en: 'Padding', sk: 'Odsadenie' },
      defaultValue: 'none',
      options: [
        { label: { en: 'None', sk: 'Žiadne' }, value: 'none' },
        { label: { en: 'Small', sk: 'Malé' }, value: 'sm' },
        { label: { en: 'Default', sk: 'Predvolené' }, value: 'default' },
        { label: { en: 'Large', sk: 'Veľké' }, value: 'lg' },
      ],
    },
    {
      name: 'columnGap',
      type: 'select',
      label: { en: 'Column Gap', sk: 'Medzera stĺpcov' },
      defaultValue: 'default',
      options: [
        { label: { en: 'Tight', sk: 'Tesná' }, value: 'tight' },
        { label: { en: 'Default', sk: 'Predvolená' }, value: 'default' },
        { label: { en: 'Wide', sk: 'Široká' }, value: 'wide' },
      ],
    },
    {
      name: 'columns',
      type: 'array',
      admin: {
        initCollapsed: true,
      },
      fields: columnFields,
    },
  ],
}
