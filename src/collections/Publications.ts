// collections/Publications.js
import type { CollectionConfig } from 'payload'
import { slugField } from '@/fields/slug'

const Publications: CollectionConfig = {
  slug: 'publications',
  labels: {
    singular: 'Publication',
    plural: 'Publications',
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'year',
      type: 'number',
      required: true,
    },
    {
      name: 'publisher',
      type: 'text',
      required: true,
    },
    {
      name: 'authors',
      type: 'relationship',
      relationTo: 'employees',
      hasMany: true,
    },
    {
      name: 'doi',
      type: 'text',
    },
    {
      name: 'anotation',
      type: 'textarea',
    },
    {
      name: 'isbn',
      type: 'text',
    },
    {
      name: 'authorsOther',
      type: 'array',
      fields: [
        // Define the fields for your author component (api::author.author)
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        // Add additional fields as needed…
      ],
    },
    ...slugField('title'),
  ],
}

export default Publications
