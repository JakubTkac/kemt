import type { Block, Field } from 'payload'

import { createBlockEditor } from '@/fields/blockLexical'
import { styleOptions } from '@/utilities/blockStyles'

const columnFields: Field[] = [
  {
    type: 'row',
    fields: [
      {
        name: 'width',
        type: 'number',
        required: true,
        defaultValue: 50,
        min: 5,
        max: 100,
        label: { en: 'Width (%)', sk: 'Šírka (%)' },
        admin: {
          description: {
            en: 'Column width as percent of the container (5–100). Columns auto-wrap to a new row when the running total exceeds 100%.',
            sk: 'Šírka stĺpca v percentách (5–100). Keď súčet šírok prekročí 100 %, ďalší stĺpec sa zalomí na nový riadok.',
          },
          step: 1,
          width: '50%',
        },
      },
      {
        name: 'padding',
        type: 'select',
        label: { en: 'Column Padding', sk: 'Odsadenie stĺpca' },
        defaultValue: 'sm',
        options: [
          { label: { en: 'None', sk: 'Žiadne' }, value: 'none' },
          { label: { en: 'Small', sk: 'Malé' }, value: 'sm' },
          { label: { en: 'Default', sk: 'Predvolené' }, value: 'default' },
          { label: { en: 'Large', sk: 'Veľké' }, value: 'lg' },
        ],
        admin: { width: '50%' },
      },
    ],
  },
  {
    name: 'richText',
    type: 'richText',
    localized: true,
    editor: createBlockEditor(),
    label: false,
  },
]

export const FlexContent: Block = {
  slug: 'flexContent',
  imageURL: '/blocks/flex-content.svg',
  interfaceName: 'FlexContentBlock',
  labels: {
    singular: { en: 'Flexible Content', sk: 'Flexibilný obsah' },
    plural: { en: 'Flexible Content Blocks', sk: 'Flexibilné obsahové bloky' },
  },
  admin: {
    group: { en: 'Layout', sk: 'Rozloženie' },
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      localized: true,
      admin: {
        description: {
          en: 'Optional heading shown above the columns. Creates an anchor for side navigation.',
          sk: 'Voliteľný nadpis zobrazený nad stĺpcami. Vytvorí kotvu pre bočnú navigáciu.',
        },
      },
    },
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
      name: 'rowGap',
      type: 'select',
      label: { en: 'Row Gap', sk: 'Medzera riadkov' },
      defaultValue: 'default',
      options: [
        { label: { en: 'None', sk: 'Žiadna' }, value: 'none' },
        { label: { en: 'Tight', sk: 'Tesná' }, value: 'tight' },
        { label: { en: 'Default', sk: 'Predvolená' }, value: 'default' },
        { label: { en: 'Wide', sk: 'Široká' }, value: 'wide' },
      ],
    },
    {
      name: 'columns',
      type: 'array',
      minRows: 1,
      admin: {
        initCollapsed: true,
        description: {
          en: 'Add columns with custom widths. Columns flow left-to-right and wrap when the row total exceeds 100%.',
          sk: 'Pridajte stĺpce s vlastnými šírkami. Stĺpce sa rozložia zľava doprava a keď súčet šírok presiahne 100 %, zalomia sa na nový riadok.',
        },
      },
      fields: columnFields,
    },
  ],
}
