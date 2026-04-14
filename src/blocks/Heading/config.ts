import type { Block } from 'payload'
import { styleOptions } from '@/utilities/blockStyles'

export const Heading: Block = {
  slug: 'heading',
  imageURL: '/blocks/heading.svg',
  interfaceName: 'HeadingBlock',
  labels: {
    singular: { en: 'Heading', sk: 'Nadpis' },
    plural: { en: 'Headings', sk: 'Nadpisy' },
  },
  admin: { group: { en: 'Text', sk: 'Text' } },
  fields: [
    {
      name: 'text',
      type: 'text',
      label: { en: 'Heading Text', sk: 'Text nadpisu' },
      required: true,
      localized: true,
    },
    {
      name: 'level',
      type: 'select',
      label: { en: 'Heading Level', sk: 'Úroveň nadpisu' },
      defaultValue: 'h2',
      required: true,
      options: [
        { label: 'H1', value: 'h1' },
        { label: 'H2', value: 'h2' },
        { label: 'H3', value: 'h3' },
        { label: 'H4', value: 'h4' },
        { label: 'H5', value: 'h5' },
        { label: 'H6', value: 'h6' },
      ],
    },
    {
      name: 'sizeOverride',
      type: 'select',
      label: { en: 'Visual Size', sk: 'Vizuálna veľkosť' },
      admin: {
        description: {
          en: 'Override the visual size independently of the semantic level.',
          sk: 'Prepísať vizuálnu veľkosť nezávisle od sémantickej úrovne.',
        },
      },
      options: [
        { label: 'H1', value: 'h1' },
        { label: 'H2', value: 'h2' },
        { label: 'H3', value: 'h3' },
        { label: 'H4', value: 'h4' },
        { label: 'H5', value: 'h5' },
        { label: 'H6', value: 'h6' },
      ],
    },
    {
      name: 'alignment',
      type: 'select',
      label: { en: 'Alignment', sk: 'Zarovnanie' },
      defaultValue: 'left',
      options: [
        { label: { en: 'Left', sk: 'Vľavo' }, value: 'left' },
        { label: { en: 'Center', sk: 'Stred' }, value: 'center' },
        { label: { en: 'Right', sk: 'Vpravo' }, value: 'right' },
      ],
    },
    {
      name: 'style',
      type: 'select',
      label: { en: 'Decoration', sk: 'Dekorácia' },
      defaultValue: 'none',
      options: [
        { label: { en: 'None', sk: 'Žiadna' }, value: 'none' },
        { label: { en: 'Underline', sk: 'Podčiarknutie' }, value: 'underline' },
        { label: { en: 'Left Border', sk: 'Ľavý okraj' }, value: 'leftBorder' },
      ],
    },
    {
      name: 'accentColor',
      type: 'select',
      label: { en: 'Accent Color', sk: 'Farba akcentu' },
      defaultValue: 'none',
      options: [...styleOptions],
      admin: {
        condition: (_, siblingData) => siblingData?.style !== 'none',
        description: {
          en: 'Color of the underline or left border.',
          sk: 'Farba podčiarknutia alebo ľavého okraja.',
        },
      },
    },
    {
      name: 'marginBottom',
      type: 'select',
      label: { en: 'Bottom Spacing', sk: 'Spodná medzera' },
      defaultValue: 'none',
      options: [
        { label: { en: 'None', sk: 'Žiadna' }, value: 'none' },
        { label: { en: 'Small', sk: 'Malá' }, value: 'sm' },
        { label: { en: 'Default', sk: 'Predvolená' }, value: 'default' },
        { label: { en: 'Large', sk: 'Veľká' }, value: 'lg' },
      ],
    },
  ],
}
