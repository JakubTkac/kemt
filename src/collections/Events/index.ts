import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { slugField, type TextField } from 'payload'
import { ensureUniqueSlug } from '../../hooks/ensureUniqueSlug'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { populateMeta } from '../../hooks/populateMeta'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { payloadSlugify } from '../../utilities/toSlug'
import { revalidateEvent, revalidateEventDelete } from './hooks/revalidateEvent'
import {
  createPublishNewsletterHook,
  createEventChangeHook,
} from '@/utilities/newsletter/createPublishHook'
import { createBlockEditor } from '@/fields/blockLexical'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Events: CollectionConfig = {
  slug: 'events',
  labels: {
    singular: { en: 'Event', sk: 'Udalosť' },
    plural: { en: 'Events', sk: 'Udalosti' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    calendar: true,
    startDate: true,
    endDate: true,
    startTime: true,
    endTime: true,
    allDay: true,
    color: true,
    customColor: true,
    publishedAt: true,
  },
  forceSelect: {
    title: true,
    slug: true,
  },
  admin: {
    group: { en: 'Events', sk: 'Udalosti' },
    useAsTitle: 'title',
    defaultColumns: ['title', 'calendar', 'startDate', 'endDate', 'publishedAt'],
    enableListViewSelectAPI: true,
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'events',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'events',
        req,
      }),
  },
  versions: {
    drafts: {
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
  hooks: {
    beforeChange: [populateMeta, populatePublishedAt],
    afterChange: [revalidateEvent, createPublishNewsletterHook('events'), createEventChangeHook()],
    afterDelete: [revalidateEventDelete],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Content', sk: 'Obsah' },
          fields: [
            {
              name: 'calendar',
              type: 'relationship',
              relationTo: 'calendars',
              required: true,
              label: { en: 'Calendar', sk: 'Kalendár' },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'color',
                  type: 'select',
                  label: { en: 'Color', sk: 'Farba' },
                  defaultValue: 'primary',
                  options: [
                    { label: { en: 'Gold (primary)', sk: 'Zlatá (primárna)' }, value: 'primary' },
                    { label: { en: 'Dark', sk: 'Tmavá' }, value: 'dark' },
                    { label: { en: 'Light Gray', sk: 'Svetlá sivá' }, value: 'lightGray' },
                    { label: { en: 'Red', sk: 'Červená' }, value: 'red' },
                    { label: { en: 'Blue', sk: 'Modrá' }, value: 'blue' },
                    { label: { en: 'Green', sk: 'Zelená' }, value: 'green' },
                    { label: { en: 'Purple', sk: 'Fialová' }, value: 'purple' },
                    { label: { en: 'Pink', sk: 'Ružová' }, value: 'pink' },
                    { label: { en: 'Custom', sk: 'Vlastná' }, value: 'custom' },
                  ],
                  admin: { width: '50%' },
                },
                {
                  name: 'customColor',
                  type: 'text',
                  label: { en: 'Custom Color (hex)', sk: 'Vlastná farba (hex)' },
                  admin: {
                    placeholder: '#E4A800',
                    width: '50%',
                    condition: (_, siblingData) => siblingData?.color === 'custom',
                  },
                  validate: (
                    value: string | null | undefined,
                    { siblingData }: { siblingData: Record<string, unknown> },
                  ) => {
                    if (siblingData?.color !== 'custom') return true
                    if (!value) return 'Hex color is required when using custom color'
                    if (!/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value)) {
                      return 'Please enter a valid hex color (e.g. #E4A800 or #F53)'
                    }
                    return true
                  },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'startDate',
                  type: 'date',
                  required: true,
                  label: { en: 'Start Date', sk: 'Dátum začiatku' },
                  admin: {
                    width: '50%',
                    date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' },
                  },
                },
                {
                  name: 'endDate',
                  type: 'date',
                  label: { en: 'End Date', sk: 'Dátum konca' },
                  admin: {
                    width: '50%',
                    date: { pickerAppearance: 'dayOnly', displayFormat: 'dd.MM.yyyy' },
                    description: {
                      en: 'Leave empty for single-day events.',
                      sk: 'Nechajte prázdne pre jednodňové udalosti.',
                    },
                  },
                },
              ],
            },
            {
              name: 'allDay',
              type: 'checkbox',
              label: { en: 'All Day', sk: 'Celý deň' },
              defaultValue: true,
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'startTime',
                  type: 'text',
                  label: { en: 'Start Time', sk: 'Čas začiatku' },
                  admin: {
                    width: '50%',
                    placeholder: '10:30',
                    condition: (_, siblingData) => !siblingData?.allDay,
                  },
                },
                {
                  name: 'endTime',
                  type: 'text',
                  label: { en: 'End Time', sk: 'Čas konca' },
                  admin: {
                    width: '50%',
                    placeholder: '11:30',
                    condition: (_, siblingData) => !siblingData?.allDay,
                  },
                },
              ],
            },
            {
              name: 'description',
              type: 'richText',
              label: { en: 'Description', sk: 'Popis' },
              localized: true,
              editor: createBlockEditor({ headings: ['h2', 'h3', 'h4', 'h5', 'h6'] }),
            },
            {
              type: 'collapsible',
              label: { en: 'Related Content', sk: 'Súvisiaci obsah' },
              fields: [
                {
                  name: 'relatedArticle',
                  type: 'relationship',
                  relationTo: 'articles',
                  label: { en: 'Related Article', sk: 'Súvisiaci článok' },
                  admin: {
                    description: {
                      en: 'Link this event to an article.',
                      sk: 'Prepojte túto udalosť s článkom.',
                    },
                  },
                },
                {
                  name: 'relatedContacts',
                  type: 'relationship',
                  relationTo: 'contacts',
                  hasMany: true,
                  label: { en: 'Related Contacts', sk: 'Súvisiace kontakty' },
                },
                {
                  name: 'relatedSubjects',
                  type: 'relationship',
                  relationTo: 'subjects',
                  hasMany: true,
                  label: { en: 'Related Subjects', sk: 'Súvisiace predmety' },
                },
              ],
            },
          ],
        },
        {
          name: 'meta',
          label: { en: 'SEO', sk: 'SEO' },
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaDescriptionField({}),
            MetaImageField({ relationTo: 'media' }),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      label: { en: 'Published At', sk: 'Publikované' },
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime' },
      },
    },
    slugField({
      localized: true,
      useAsSlug: 'title',
      slugify: payloadSlugify,
      overrides: (field) => {
        const slugTextField = field.fields[1] as TextField
        slugTextField.unique = false
        const existing = slugTextField.hooks?.beforeChange || []
        slugTextField.hooks = {
          ...slugTextField.hooks,
          beforeChange: [...existing, ensureUniqueSlug('events')],
        }
        return field
      },
    }),
  ],
}
