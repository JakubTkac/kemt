import { Field } from 'payload'

export const searchFields: Field[] = [
  {
    name: 'slug',
    type: 'text',
    index: true,
    localized: true,
    admin: {
      readOnly: true,
    },
  },
  {
    name: 'meta',
    label: { en: 'Meta', sk: 'Meta' },
    type: 'group',
    index: true,
    admin: {
      readOnly: true,
    },
    fields: [
      {
        type: 'text',
        name: 'title',
        localized: true,
        label: { en: 'Title', sk: 'Názov' },
      },
      {
        type: 'text',
        name: 'description',
        localized: true,
        label: { en: 'Description', sk: 'Popis' },
      },
      {
        name: 'image',
        label: { en: 'Image', sk: 'Obrázok' },
        type: 'upload',
        relationTo: 'media',
      },
    ],
  },
  {
    name: 'email',
    type: 'email',
    index: true,
    admin: {
      readOnly: true,
    },
  },
  {
    name: 'phone',
    type: 'text',
    index: true,
    admin: {
      readOnly: true,
    },
  },
  {
    name: 'abbreviation',
    type: 'text',
    index: true,
    admin: {
      readOnly: true,
    },
  },
  {
    name: 'startDate',
    type: 'date',
    index: true,
    admin: {
      readOnly: true,
    },
  },
  {
    name: 'endDate',
    type: 'date',
    admin: {
      readOnly: true,
    },
  },
]
