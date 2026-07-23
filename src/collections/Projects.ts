// collections/Projects.js
import type { CollectionConfig } from 'payload'
import { slugField } from '@/fields/slug'

const Projects: CollectionConfig = {
  slug: 'projects',
  defaultPopulate: {
    title: true,
    slug: true,
    image: true,
  },
  labels: {
    singular: 'Project',
    plural: 'Projects',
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
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'authors',
      type: 'relationship',
      relationTo: 'employees',
      hasMany: true,
    },
    {
      name: 'authorsOther',
      type: 'array',
      fields: [
        // Define the fields for the author component as above
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        // Additional fields as needed…
      ],
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Aktívny', value: 'Aktívny' },
        { label: 'Ukončený', value: 'Ukončený' },
      ],
      required: true,
    },
    ...slugField('title'),
  ],
}

export default Projects
