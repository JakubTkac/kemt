import type { Block } from 'payload'

import { link } from '@/fields/link'
import { cardSizeField } from '@/utilities/cardSizes'

export const EventList: Block = {
  slug: 'eventList',
  imageURL: '/blocks/event-list.svg',
  interfaceName: 'EventListBlock',
  labels: {
    singular: { en: 'Event List', sk: 'Zoznam udalostí' },
    plural: { en: 'Event Lists', sk: 'Zoznamy udalostí' },
  },
  admin: { group: { en: 'Data & Lists', sk: 'Dáta a zoznamy' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      localized: true,
      admin: {
        description: {
          en: 'Optional heading shown above the event list. Creates an anchor for side navigation.',
          sk: 'Voliteľný nadpis zobrazený nad zoznamom udalostí. Vytvorí kotvu pre bočnú navigáciu.',
        },
      },
    },
    {
      name: 'showMonthHeadings',
      type: 'checkbox',
      label: { en: 'Show month headings', sk: 'Zobraziť nadpisy mesiacov' },
      defaultValue: true,
    },
    cardSizeField({ defaultValue: 'md' }),
    {
      name: 'events',
      type: 'array',
      label: { en: 'Events', sk: 'Udalosti' },
      minRows: 1,
      labels: {
        singular: { en: 'Event', sk: 'Udalosť' },
        plural: { en: 'Events', sk: 'Udalosti' },
      },
      fields: [
        {
          name: 'date',
          type: 'date',
          label: { en: 'Date', sk: 'Dátum' },
          required: true,
          admin: {
            date: {
              pickerAppearance: 'dayOnly',
              displayFormat: 'dd. MM. yyyy',
            },
          },
        },
        {
          name: 'title',
          type: 'text',
          label: { en: 'Title', sk: 'Názov' },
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
          name: 'enableLink',
          type: 'checkbox',
          label: { en: 'Add link', sk: 'Pridať odkaz' },
          defaultValue: false,
        },
        link({
          disableLabel: true,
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
