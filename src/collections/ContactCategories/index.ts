import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'
import { slugField } from 'payload'
import { payloadSlugify } from '../../utilities/toSlug'

export const ContactCategories: CollectionConfig = {
  slug: 'contact-categories',
  labels: {
    singular: { en: 'Contact Category', sk: 'Kategória kontaktu' },
    plural: { en: 'Contact Categories', sk: 'Kategórie kontaktov' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug'],
    group: { en: 'Contacts', sk: 'Kontakty' },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    slugField({ slugify: payloadSlugify }),
  ],
}
