// collections/Projects.js
import type { CollectionConfig } from 'payload'

const Projects: CollectionConfig = {
  slug: 'projects',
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
      name: 'slug',
      type: 'slug',
      from: 'title',
      required: true,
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
  ],
};

export default Projects;
