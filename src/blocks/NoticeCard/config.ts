import type { Block } from 'payload'

import { link } from '@/fields/link'
import { iconField } from '@/fields/iconField'
import { blockLexical } from '@/fields/blockLexical'

export const NoticeCard: Block = {
  slug: 'noticeCard',
  imageURL: '/blocks/notice-card.svg',
  interfaceName: 'NoticeCardBlock',
  labels: {
    singular: { en: 'Notice Card', sk: 'Oznamovacia karta' },
    plural: { en: 'Notice Cards', sk: 'Oznamovacie karty' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      name: 'variant',
      type: 'select',
      label: { en: 'Style', sk: 'Štýl' },
      defaultValue: 'default',
      options: [
        { label: { en: 'Dark', sk: 'Tmavý' }, value: 'default' },
        { label: { en: 'Inverted', sk: 'Invertovaný' }, value: 'inverted' },
        { label: { en: 'Light', sk: 'Svetlý' }, value: 'light' },
        { label: { en: 'Outline', sk: 'Obrys' }, value: 'outline' },
      ],
    },
    {
      name: 'cards',
      type: 'array',
      label: { en: 'Cards', sk: 'Karty' },
      minRows: 1,
      maxRows: 4,
      labels: {
        singular: { en: 'Card', sk: 'Karta' },
        plural: { en: 'Cards', sk: 'Karty' },
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: { en: 'Image', sk: 'Obrázok' },
          admin: {
            description: {
              en: 'Circular image. If empty, icon will be used instead.',
              sk: 'Kruhový obrázok. Ak je prázdny, použije sa ikona.',
            },
          },
        },
        iconField({
          admin: {
            description: {
              en: 'Icon shown in gold circle when no image is set.',
              sk: 'Ikona zobrazená v zlatom kruhu keď nie je nastavený obrázok.',
            },
          },
        }),
        {
          name: 'title',
          type: 'text',
          label: { en: 'Title', sk: 'Nadpis' },
          required: true,
          localized: true,
        },
        {
          name: 'content',
          type: 'richText',
          label: { en: 'Content', sk: 'Obsah' },
          localized: true,
          editor: blockLexical,
        },
        {
          name: 'enableLink',
          type: 'checkbox',
          label: { en: 'Add link', sk: 'Pridať odkaz' },
          defaultValue: false,
        },
        link({
          disableLabel: false,
          appearances: false,
          overrides: {
            admin: {
              condition: (_data, siblingData) => Boolean(siblingData?.enableLink),
            },
          },
        }),
      ],
    },
  ],
}
