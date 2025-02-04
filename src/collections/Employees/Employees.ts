// collections/Employees.js
import type { CollectionConfig } from 'payload'
import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from '@/fields/slug'
import {
  revalidateEmployee,
  revalidateEmployeeDelete,
} from '@/collections/Employees/hooks/revalidateEmployees'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

const Employees: CollectionConfig = {
  slug: 'employees',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    image: true,
  },
  labels: {
    singular: 'Employee',
    plural: 'Employees',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === 'string' ? data.slug : '',
          collection: 'employees',
          req,
        })

        return path
      },
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === 'string' ? data.slug : '',
        collection: 'employees',
        req,
      }),
  },
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data?.meta?.image && typeof data.meta.image === 'string') {
          const parsed = parseInt(data.meta.image, 10)
          if (!isNaN(parsed)) {
            data.meta.image = parsed
          }
        }
        return data
      },
    ],
    afterChange: [revalidateEmployee],
    afterDelete: [revalidateEmployeeDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
  fields: [
    {
      name: 'title',
      label: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'searchSlug',
      type: 'text',
      admin: {
        readOnly: true,
        hidden: true,
      },
      defaultValue: 'employees',
    },
    {
      name: 'phoneNumber',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'address',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      localized: true,
      type: 'textarea',
    },
    {
      name: 'titlesBeforeName',
      type: 'text',
    },
    {
      name: 'titlesAfterName',
      type: 'text',
    },
    {
      name: 'publications',
      type: 'relationship',
      relationTo: 'publications',
      hasMany: true,
    },
    {
      name: 'projects',
      type: 'relationship',
      relationTo: 'projects',
      hasMany: true,
    },
    {
      name: 'subjects',
      type: 'relationship',
      relationTo: 'subjects',
      hasMany: true,
    },
    // Uncomment these if you have collections for awards and patents:
    // {
    //   name: 'awards',
    //   type: 'relationship',
    //   relationTo: 'awards',
    //   hasMany: true,
    // },
    // {
    //   name: 'patents',
    //   type: 'relationship',
    //   relationTo: 'patents',
    //   hasMany: true,
    // },
    {
      name: 'departmentTitle',
      label: 'title',
      type: 'text',
      localized: true,
    },
    // {
    //   name: 'managements',
    //   type: 'relationship',
    //   relationTo: 'managements',
    //   hasMany: true,
    // },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: false,
      hooks: {
        beforeChange: [
          ({ value }) => {
            if (typeof value === 'string') {
              const num = parseInt(value, 10)
              if (!isNaN(num)) return num
            }
            return value
          },
        ],
      },
    },
    {
      name: 'roomNumber',
      type: 'text',
    },
    {
      type: 'tabs',
      tabs: [
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'title',
              descriptionPath: 'description',
              imagePath: 'image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              hasGenerateFn: true,
              relationTo: 'media',
            }),

            MetaDescriptionField({
              hasGenerateFn: true,
            }),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    ...slugField('title'),
  ],
}

export default Employees
