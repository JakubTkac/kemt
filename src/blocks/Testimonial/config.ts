import type { Block } from 'payload'
import { styleOptionsNoNone } from '@/utilities/blockStyles'
import { cardSizeField } from '@/utilities/cardSizes'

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
    cardSizeField({ defaultValue: 'md' }),
    {
      name: 'items',
      type: 'array',
      label: { en: 'Testimonials', sk: 'Referencie' },
      minRows: 1,
      fields: [
        {
          name: 'source',
          type: 'select',
          label: { en: 'Source', sk: 'Zdroj' },
          defaultValue: 'external',
          required: true,
          options: [
            { label: { en: 'External person', sk: 'Externá osoba' }, value: 'external' },
            { label: { en: 'Internal contact', sk: 'Interný kontakt' }, value: 'internal' },
          ],
          admin: {
            description: {
              en: 'Internal contacts pull name, subtitle, photo from the Contacts collection and link to the contact detail page.',
              sk: 'Pre interné kontakty sa meno, pozícia a fotografia načítajú z kolekcie Kontakty a celá karta odkazuje na detail kontaktu.',
            },
          },
        },
        {
          name: 'contact',
          type: 'relationship',
          relationTo: 'contacts',
          label: { en: 'Contact', sk: 'Kontakt' },
          required: true,
          admin: {
            condition: (_, siblingData) => siblingData?.source === 'internal',
          },
        },
        {
          name: 'avatar',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Avatar', sk: 'Fotografia' },
          filterOptions: {
            mimeType: { contains: 'image' },
          },
          admin: {
            condition: (_, siblingData) => siblingData?.source !== 'internal',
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
          admin: {
            condition: (_, siblingData) => siblingData?.source !== 'internal',
          },
        },
        {
          name: 'subtitle',
          type: 'text',
          label: { en: 'Position / Company', sk: 'Pozícia / Firma' },
          localized: true,
          admin: {
            condition: (_, siblingData) => siblingData?.source !== 'internal',
          },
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
