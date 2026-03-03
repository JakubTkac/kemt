import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'

export const StudyPrograms: CollectionConfig = {
  slug: 'study-programs',
  labels: {
    singular: { en: 'Study Program', sk: 'Študijný program' },
    plural: { en: 'Study Programs', sk: 'Študijné programy' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'value', 'slug'],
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
          en: 'Unique identifier (e.g. "pocitacove-siete")',
          sk: 'Unikátny identifikátor (napr. "pocitacove-siete")',
        },
      },
    },
    {
      name: 'slug',
      type: 'text',
      localized: true,
      unique: true,
      index: true,
      label: { en: 'Slug', sk: 'Slug' },
      admin: {
        description: {
          en: 'URL-friendly slug for subpages (auto-generated from title per locale)',
          sk: 'URL slug pre podstránky (automaticky generovaný z názvu podľa jazyka)',
        },
      },
    },
  ],
}
