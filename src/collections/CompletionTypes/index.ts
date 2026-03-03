import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'

export const CompletionTypes: CollectionConfig = {
  slug: 'completion-types',
  labels: {
    singular: { en: 'Completion Type', sk: 'Typ ukončenia' },
    plural: { en: 'Completion Types', sk: 'Typy ukončenia' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'value'],
    group: { en: 'Subjects', sk: 'Predmety' },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      label: { en: 'Title', sk: 'Názov' },
    },
    {
      name: 'value',
      type: 'text',
      required: true,
      unique: true,
      label: { en: 'Value (unique key)', sk: 'Hodnota (unikátny kľúč)' },
      admin: {
        description: {
          en: 'Unique identifier used internally (e.g. "graded-credit-test")',
          sk: 'Unikátny identifikátor používaný interne (napr. "klasifikovany-zapocet")',
        },
      },
    },
  ],
}
