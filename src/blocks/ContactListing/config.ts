import type { Block } from 'payload'

export const ContactListing: Block = {
  slug: 'contactListing',
  interfaceName: 'ContactListingBlock',
  labels: {
    singular: 'Contact Listing',
    plural: 'Contact Listings',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      required: true,
      localized: true,
      defaultValue: 'Kontaktné údaje',
    },
    {
      name: 'searchPlaceholder',
      type: 'text',
      label: 'Search Placeholder',
      localized: true,
      defaultValue: 'Hľadať kontakt...',
    },
    {
      name: 'uncategorizedLabel',
      type: 'text',
      label: '"Uncategorized" category label',
      localized: true,
      defaultValue: 'Nezaradené',
    },
  ],
}
