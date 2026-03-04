import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'

export const ObligationTypes: CollectionConfig = {
  slug: 'obligation-types',
  labels: {
    singular: { en: 'Obligation Type', sk: 'Typ povinnosti' },
    plural: { en: 'Obligation Types', sk: 'Typy povinnosti' },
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
          en: 'Unique identifier used internally (e.g. "P", "PV", "V")',
          sk: 'Unikátny identifikátor používaný interne (napr. "P", "PV", "V")',
        },
      },
    },
  ],
}
