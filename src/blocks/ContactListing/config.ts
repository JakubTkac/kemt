import type { Block } from 'payload'

export const ContactListing: Block = {
  slug: 'contactListing',
  imageURL: '/blocks/contact-listing.svg',
  interfaceName: 'ContactListingBlock',
  labels: {
    singular: { en: 'Contact Listing', sk: 'Zoznam kontaktov' },
    plural: { en: 'Contact Listings', sk: 'Zoznamy kontaktov' },
  },
  admin: { group: { en: 'References', sk: 'Referencie' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      required: true,
      localized: true,
      defaultValue: 'Kontaktné údaje',
    },
    {
      name: 'searchPlaceholder',
      type: 'text',
      label: { en: 'Search Placeholder', sk: 'Zástupný text vyhľadávania' },
      localized: true,
      defaultValue: 'Hľadať kontakt...',
    },
    {
      name: 'uncategorizedLabel',
      type: 'text',
      label: { en: '"Uncategorized" category label', sk: 'Popis kategórie "Nezaradené"' },
      localized: true,
      defaultValue: 'Nezaradené',
    },
  ],
}
