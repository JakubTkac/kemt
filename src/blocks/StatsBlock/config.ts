import type { Block } from 'payload'

import { iconOptions } from '@/fields/iconField'
import { styleOptionsNoNone } from '@/utilities/blockStyles'

export const StatsBlock: Block = {
  slug: 'statsBlock',
  imageURL: '/blocks/stats.svg',
  interfaceName: 'StatsBlock',
  labels: {
    singular: { en: 'Stats Block', sk: 'Blok štatistík' },
    plural: { en: 'Stats Blocks', sk: 'Bloky štatistík' },
  },
  admin: { group: { en: 'Data & Lists', sk: 'Dáta a zoznamy' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      localized: true,
      label: { en: 'Heading', sk: 'Nadpis' },
    },
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'secondary',
      options: [...styleOptionsNoNone],
    },
    {
      name: 'width',
      type: 'select',
      label: { en: 'Width', sk: 'Šírka' },
      defaultValue: 'full',
      options: [
        { label: { en: 'Full Width', sk: 'Plná šírka' }, value: 'full' },
        { label: { en: 'Contained', sk: 'Obmedzená' }, value: 'contained' },
      ],
    },
    {
      name: 'alignment',
      type: 'select',
      label: { en: 'Item Alignment', sk: 'Zarovnanie položiek' },
      defaultValue: 'spread',
      options: [
        {
          label: { en: 'Spread (edge to edge)', sk: 'Rozprestierané (od kraja po kraj)' },
          value: 'spread',
        },
        { label: { en: 'Center', sk: 'Na stred' }, value: 'center' },
        { label: { en: 'Left', sk: 'Vľavo' }, value: 'left' },
        { label: { en: 'Right', sk: 'Vpravo' }, value: 'right' },
        { label: { en: 'Even spacing', sk: 'Rovnomerné rozostupy' }, value: 'even' },
      ],
    },
    {
      name: 'gap',
      type: 'select',
      label: { en: 'Gap between items', sk: 'Medzera medzi položkami' },
      defaultValue: 'sp-lg',
      options: [
        { label: { en: 'Extra Small', sk: 'Extra malá' }, value: 'sp-sm' },
        { label: { en: 'Small', sk: 'Malá' }, value: 'sp-md' },
        { label: { en: 'Medium', sk: 'Stredná' }, value: 'sp-lg' },
        { label: { en: 'Large', sk: 'Veľká' }, value: 'sp-xl' },
        { label: { en: 'Extra Large', sk: 'Extra veľká' }, value: 'section' },
        { label: { en: 'Huge', sk: 'Obrovská' }, value: 'section-lg' },
      ],
      admin: {
        condition: (_, siblingData) =>
          siblingData?.alignment === 'left' ||
          siblingData?.alignment === 'right' ||
          siblingData?.alignment === 'center',
        description: {
          en: 'Space between stat items.',
          sk: 'Medzera medzi položkami.',
        },
      },
    },
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 6,
      labels: {
        singular: { en: 'Stat', sk: 'Štatistika' },
        plural: { en: 'Stats', sk: 'Štatistiky' },
      },
      fields: [
        {
          name: 'iconType',
          type: 'select',
          label: { en: 'Icon Type', sk: 'Typ ikony' },
          defaultValue: 'upload',
          options: [
            { label: { en: 'Upload Image', sk: 'Nahrať obrázok' }, value: 'upload' },
            { label: { en: 'Choose Icon', sk: 'Vybrať ikonu' }, value: 'icon' },
          ],
        },
        {
          name: 'iconImage',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Icon Image', sk: 'Obrázok ikony' },
          filterOptions: {
            mimeType: { contains: 'image' },
          },
          admin: {
            condition: (_, siblingData) => siblingData?.iconType !== 'icon',
            description: {
              en: 'SVG or small image displayed in the circle.',
              sk: 'SVG alebo malý obrázok zobrazený v kruhu.',
            },
          },
        },
        {
          name: 'icon',
          type: 'select',
          label: { en: 'Icon', sk: 'Ikona' },
          options: [...iconOptions],
          admin: {
            condition: (_, siblingData) => siblingData?.iconType === 'icon',
          },
        },
        {
          name: 'value',
          type: 'text',
          required: true,
          localized: true,
          label: { en: 'Value', sk: 'Hodnota' },
          admin: {
            description: {
              en: 'The stat number/value, e.g. "15 350", "42"',
              sk: 'Číslo/hodnota štatistiky, napr. "15 350", "42"',
            },
          },
        },
        {
          name: 'description',
          type: 'text',
          required: true,
          localized: true,
          label: { en: 'Description', sk: 'Popis' },
          admin: {
            description: {
              en: 'Short text below the number, e.g. "students already earned a degree"',
              sk: 'Krátky text pod číslom, napr. "študentov už získalo diplom inžiniera"',
            },
          },
        },
      ],
    },
  ],
}
