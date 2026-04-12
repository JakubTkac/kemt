import type { Block } from 'payload'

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
      name: 'accentLine',
      type: 'checkbox',
      label: { en: 'Show decorative accent line', sk: 'Zobraziť dekoratívnu linku' },
      defaultValue: false,
    },
  ],
}
