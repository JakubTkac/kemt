import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'
import type { FieldHook } from 'payload'

export const Contacts: CollectionConfig = {
  slug: 'contacts',
  labels: {
    singular: 'Contact',
    plural: 'Contacts',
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
          label: 'Identity',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'titlesBeforeName',
                  type: 'text',
                  label: 'Titles Before Name',
                  admin: { width: '25%', placeholder: 'prof. Ing.' },
                },
                {
                  name: 'firstName',
                  type: 'text',
                  required: true,
                  label: 'First Name',
                  admin: { width: '25%' },
                },
                {
                  name: 'lastName',
                  type: 'text',
                  required: true,
                  label: 'Last Name',
                  admin: { width: '25%' },
                },
                {
                  name: 'titlesAfterName',
                  type: 'text',
                  label: 'Titles After Name',
                  admin: { width: '25%', placeholder: 'PhD.' },
                },
              ],
            },
            {
              name: 'subtitle',
              type: 'text',
              localized: true,
              label: 'Subtitle / Role',
            },
            {
              name: 'photo',
              type: 'upload',
              relationTo: 'media',
              label: 'Photo',
            },
          ],
        },
        {
          label: 'Contact Info',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'email',
                  type: 'email',
                  label: 'Email',
                  admin: { width: '50%' },
                },
                {
                  name: 'phone',
                  type: 'text',
                  label: 'Phone',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'office',
              type: 'text',
              label: 'Office',
            },
          ],
        },
        {
          label: 'Academic IDs',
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
          label: 'Content',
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
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from name. Leave empty to auto-generate.',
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
