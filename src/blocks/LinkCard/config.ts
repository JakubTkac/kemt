import type { Block } from 'payload'

import { link } from '@/fields/link'
import { iconField } from '@/fields/iconField'
import { styleOptionsNoNone } from '@/utilities/blockStyles'
import { cardSizeField } from '@/utilities/cardSizes'

export const LinkCard: Block = {
  slug: 'linkCard',
  imageURL: '/blocks/link-card.svg',
  interfaceName: 'LinkCardBlock',
  labels: {
    singular: { en: 'Link Card', sk: 'Odkazová karta' },
    plural: { en: 'Link Cards', sk: 'Odkazové karty' },
  },
  admin: { group: { en: 'Cards', sk: 'Karty' } },
  fields: [
    {
      name: 'style',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'secondary',
      options: [...styleOptionsNoNone],
      admin: {
        description: {
          en: 'With image: styles the text panel. Without image: styles the whole card.',
          sk: 'S obrázkom: štýluje textový panel. Bez obrázka: štýluje celú kartu.',
        },
      },
    },
    {
      name: 'title',
      type: 'text',
      label: { en: 'Title', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    {
      name: 'description',
      type: 'textarea',
      label: { en: 'Description', sk: 'Popis' },
      localized: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'Image', sk: 'Obrázok' },
      filterOptions: {
        mimeType: { contains: 'image' },
      },
      admin: {
        description: {
          en: 'Photo for the card. If empty, the card uses a dark background with the icon.',
          sk: 'Fotografia pre kartu. Ak je prázdna, karta použije tmavé pozadie s ikonou.',
        },
      },
    },
    iconField({
      admin: {
        description: {
          en: 'Icon shown when no image is set. Displayed on dark background.',
          sk: 'Ikona zobrazená keď nie je nastavený obrázok. Zobrazená na tmavom pozadí.',
        },
      },
    }),
    link({
      disableLabel: true,
      appearances: false,
    }),
    cardSizeField({ defaultValue: 'md' }),
  ],
}
