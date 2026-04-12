import type { Block } from 'payload'

export const SubjectReference: Block = {
  slug: 'subjectReference',
  imageURL: '/blocks/subject-ref.svg',
  interfaceName: 'SubjectReferenceBlock',
  labels: {
    singular: { en: 'Subject Reference', sk: 'Odkaz na predmet' },
    plural: { en: 'Subject References', sk: 'Odkazy na predmety' },
  },
  admin: { group: { en: 'References', sk: 'Referencie' } },
  fields: [
    {
      name: 'subjects',
      type: 'relationship',
      relationTo: 'subjects',
      hasMany: true,
      required: true,
      label: { en: 'Subjects', sk: 'Predmety' },
    },
  ],
}
