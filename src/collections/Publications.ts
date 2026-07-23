// collections/Publications.js
import type { CollectionConfig } from 'payload'
import { slugField } from '@/fields/slug'
import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'

const Publications: CollectionConfig = {
  slug: 'publications',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  labels: {
    singular: 'Publication',
    plural: 'Publications',
  },
  defaultPopulate: {
    title: true,
    slug: true,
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
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    ...slugField('title'),
  ],
}

export default Publications
