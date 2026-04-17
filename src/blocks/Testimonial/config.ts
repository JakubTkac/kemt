import type { Block } from 'payload'
import { styleOptionsNoNone } from '@/utilities/blockStyles'

export const Testimonial: Block = {
  slug: 'testimonial',
  imageURL: '/blocks/testimonial.svg',
  interfaceName: 'TestimonialBlock',
  labels: {
    singular: { en: 'Testimonial', sk: 'Referencia' },
    plural: { en: 'Testimonials', sk: 'Referencie' },
  },
  admin: { group: { en: 'Data & Lists', sk: 'Dáta a zoznamy' } },
  fields: [
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'secondary',
      options: [...styleOptionsNoNone],
    },
    {
      name: 'columns',
      type: 'select',
      label: { en: 'Layout', sk: 'Rozloženie' },
      defaultValue: '1',
      options: [
        { label: { en: 'Single Column', sk: 'Jeden stĺpec' }, value: '1' },
        { label: { en: 'Two Columns', sk: 'Dva stĺpce' }, value: '2' },
      ],
    },
    {
      name: 'items',
      type: 'array',
      label: { en: 'Testimonials', sk: 'Referencie' },
      minRows: 1,
      fields: [
        {
          name: 'avatar',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Avatar', sk: 'Fotografia' },
          filterOptions: {
            mimeType: { contains: 'image' },
          },
          admin: {
            description: {
              en: 'Optional photo. A placeholder will be shown if empty.',
              sk: 'Voliteľná fotografia. Ak je prázdna, zobrazí sa zástupný obrázok.',
            },
          },
        },
        {
          name: 'name',
          type: 'text',
          label: { en: 'Name', sk: 'Meno' },
          required: true,
          localized: true,
        },
        {
          name: 'subtitle',
          type: 'text',
          label: { en: 'Position / Company', sk: 'Pozícia / Firma' },
          localized: true,
        },
        {
          name: 'quote',
          type: 'textarea',
          label: { en: 'Quote', sk: 'Citát' },
          localized: true,
        },
      ],
      admin: {
        initCollapsed: true,
      },
    },
  ],
}
