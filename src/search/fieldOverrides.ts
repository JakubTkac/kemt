import { Field } from 'payload'

export const searchFields: Field[] = [
  {
    name: 'slug',
    type: 'text',
    index: true,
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
        label: { en: 'Title', sk: 'Názov' },
      },
      {
        type: 'text',
        name: 'description',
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
]
