import type { Block } from 'payload'

export const SubjectListing: Block = {
  slug: 'subjectListing',
  imageURL: '/blocks/subject-listing.svg',
  interfaceName: 'SubjectListingBlock',
  labels: {
    singular: { en: 'Subject Listing', sk: 'Zoznam predmetov' },
    plural: { en: 'Subject Listings', sk: 'Zoznamy predmetov' },
  },
  admin: { group: { en: 'Listings', sk: 'Výpisy' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      required: true,
      localized: true,
      defaultValue: 'Predmety',
    },
    {
      name: 'perPage',
      type: 'number',
      label: { en: 'Subjects per page', sk: 'Predmetov na stránku' },
      defaultValue: 12,
      min: 1,
      max: 50,
    },
  ],
}
