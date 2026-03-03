import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'
import type { FieldHook } from 'payload'

export const Contacts: CollectionConfig = {
  slug: 'contacts',
  labels: {
    singular: { en: 'Contact', sk: 'Kontakt' },
    plural: { en: 'Contacts', sk: 'Kontakty' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['lastName', 'firstName', 'category', 'email'],
    group: { en: 'Contacts', sk: 'Kontakty' },
  },
  fields: [
    {
      name: 'fullName',
      type: 'text',
      admin: {
        hidden: true,
      },
      hooks: {
        beforeChange: [
          ({ siblingData }) => {
            delete siblingData.fullName
          },
        ],
        afterRead: [
          ({ data }) => {
            if (!data) return ''
            const parts = [
              data.titlesBeforeName,
              data.firstName,
              data.lastName,
              data.titlesAfterName,
            ].filter(Boolean)
            return parts.join(' ')
          },
        ],
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Identity', sk: 'Identita' },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'titlesBeforeName',
                  type: 'text',
                  label: { en: 'Titles Before Name', sk: 'Tituly pred menom' },
                  admin: { width: '25%', placeholder: 'prof. Ing.' },
                },
                {
                  name: 'firstName',
                  type: 'text',
                  required: true,
                  label: { en: 'First Name', sk: 'Meno' },
                  admin: { width: '25%' },
                },
                {
                  name: 'lastName',
                  type: 'text',
                  required: true,
                  label: { en: 'Last Name', sk: 'Priezvisko' },
                  admin: { width: '25%' },
                },
                {
                  name: 'titlesAfterName',
                  type: 'text',
                  label: { en: 'Titles After Name', sk: 'Tituly za menom' },
                  admin: { width: '25%', placeholder: 'PhD.' },
                },
              ],
            },
            {
              name: 'subtitle',
              type: 'text',
              localized: true,
              label: { en: 'Subtitle / Role', sk: 'Podtitul / Rola' },
            },
            {
              name: 'photo',
              type: 'upload',
              relationTo: 'media',
              label: { en: 'Photo', sk: 'Fotografia' },
            },
          ],
        },
        {
          label: { en: 'Contact Info', sk: 'Kontaktné informácie' },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'email',
                  type: 'email',
                  label: { en: 'Email', sk: 'E-mail' },
                  admin: { width: '50%' },
                },
                {
                  name: 'phone',
                  type: 'text',
                  label: { en: 'Phone', sk: 'Telefón' },
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'office',
              type: 'text',
              label: { en: 'Office', sk: 'Kancelária' },
            },
          ],
        },
        {
          label: { en: 'Academic IDs', sk: 'Akademické identifikátory' },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'orcid',
                  type: 'text',
                  label: 'ORCID',
                  admin: { width: '50%', placeholder: '0000-0000-0000-0000' },
                },
                {
                  name: 'publons',
                  type: 'text',
                  label: 'Publons / WoS Researcher ID',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'wos',
                  type: 'text',
                  label: 'Web of Science ID',
                  admin: { width: '50%' },
                },
                {
                  name: 'scopus',
                  type: 'text',
                  label: 'Scopus Author ID',
                  admin: { width: '50%' },
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Content', sk: 'Obsah' },
          fields: [
            {
              name: 'content',
              type: 'richText',
              localized: true,
            },
          ],
        },
      ],
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'contact-categories',
      hasMany: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'maisId',
      type: 'text',
      label: 'MAIS ID',
      admin: {
        position: 'sidebar',
        description: {
          en: 'MAIS employee ID (e.g. 156327)',
          sk: 'MAIS ID zamestnanca (napr. 156327)',
        },
      },
    },
    {
      name: 'displaySchedule',
      type: 'checkbox',
      label: { en: 'Display Schedule', sk: 'Zobraziť rozvrh' },
      defaultValue: false,
      admin: {
        position: 'sidebar',
        condition: (data) => Boolean(data?.maisId),
        description: {
          en: 'Show MAIS schedule on contact page',
          sk: 'Zobraziť rozvrh z MAISu na stránke kontaktu',
        },
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: {
          en: 'Auto-generated from name. Leave empty to auto-generate.',
          sk: 'Automaticky vygenerované z mena. Nechajte prázdne pre automatické generovanie.',
        },
      },
      hooks: {
        beforeChange: [
          (({ data, value }) => {
            if (value) return value
            if (!data?.firstName && !data?.lastName) return value
            return [data.firstName, data.lastName]
              .filter(Boolean)
              .join(' ')
              .toLowerCase()
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-|-$/g, '')
          }) as FieldHook,
        ],
      },
    },
  ],
}
