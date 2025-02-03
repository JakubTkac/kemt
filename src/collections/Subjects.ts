// collections/Subjects.js
import type { CollectionConfig } from 'payload'
import { slugField } from '@/fields/slug'

const Subjects: CollectionConfig = {
  slug: 'subjects',
  labels: {
    singular: 'Subject',
    plural: 'Subjects',
  },
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'shortTitle',
      type: 'text',
      required: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'subjectID',
      type: 'number',
      required: true,
    },
    {
      name: 'teaching',
      type: 'relationship',
      relationTo: 'employees',
      hasMany: true,
    },
    {
      name: 'lecturings',
      type: 'relationship',
      relationTo: 'employees',
      hasMany: true,
    },
    {
      name: 'anotation',
      type: 'textarea',
    },
    {
      name: 'guarantor',
      type: 'relationship',
      relationTo: 'employees',
    },
    {
      name: 'language',
      type: 'text',
      required: true,
    },
    {
      name: 'websitePage',
      type: 'text',
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Povinný', value: 'Povinný' },
        { label: 'Povinné voliteľný', value: 'Povinné voliteľný' },
        { label: 'Voliteľný', value: 'Voliteľný' },
      ],
      required: true,
    },
    // {
    //   name: 'studyProgrammes',
    //   type: 'relationship',
    //   relationTo: 'study-programmes', // Ensure you have a collection for study programmes
    //   hasMany: true,
    // },
    // {
    //   name: 'studyYear',
    //   type: 'relationship',
    //   relationTo: 'study-years', // Ensure you have a study years collection
    // },
    {
      name: 'credits',
      type: 'number',
      required: true,
    },
    {
      name: 'completion',
      type: 'select',
      options: [
        { label: 'Zápočet (Z-U)', value: 'Zápočet (Z-U)' },
        { label: 'Klasifikovaný zápočet (KZ)', value: 'Klasifikovaný zápočet (KZ)' },
        { label: 'Zápočet a skúška (ZS)', value: 'Zápočet a skúška (ZS)' },
        { label: 'Zápočet (Z-%)', value: 'Zápočet (Z-%)' },
      ],
    },
    {
      name: 'hoursPerSemester',
      type: 'number',
    },
    {
      name: 'hoursPerWeek',
      type: 'number',
    },
    {
      name: 'studyMethod',
      type: 'text',
    },
    {
      name: 'syllabus',
      type: 'richText',
      localized: true,
    },
    {
      name: 'formOfTeaching',
      type: 'text',
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        // SEO fields analogous to your "shared.seo" component
        {
          name: 'metaTitle',
          type: 'text',
        },
        {
          name: 'metaDescription',
          type: 'textarea',
        },
      ],
    },
    ...slugField('title'),
  ],
}

export default Subjects
