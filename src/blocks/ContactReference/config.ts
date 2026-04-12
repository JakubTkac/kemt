import type { Block } from 'payload'

export const ContactReference: Block = {
  slug: 'contactReference',
  imageURL: '/blocks/contact-ref.svg',
  interfaceName: 'ContactReferenceBlock',
  labels: {
    singular: { en: 'Contact Reference', sk: 'Odkaz na kontakt' },
    plural: { en: 'Contact References', sk: 'Odkazy na kontakty' },
  },
  admin: { group: { en: 'References', sk: 'Referencie' } },
  fields: [
    {
      name: 'contacts',
      type: 'relationship',
      relationTo: 'contacts',
      hasMany: true,
      required: true,
      label: { en: 'Contacts', sk: 'Kontakty' },
    },
  ],
}
