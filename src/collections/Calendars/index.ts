import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'

export const Calendars: CollectionConfig = {
  slug: 'calendars',
  labels: {
    singular: { en: 'Calendar', sk: 'Kalendár' },
    plural: { en: 'Calendars', sk: 'Kalendáre' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title'],
    group: { en: 'Events', sk: 'Udalosti' },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
  ],
}
