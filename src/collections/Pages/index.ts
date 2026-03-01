import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { Hero } from '../../blocks/Hero/config'
import { Heading } from '../../blocks/Heading/config'
import { LatestArticles } from '../../blocks/LatestArticles/config'
import { StatsBlock } from '../../blocks/StatsBlock/config'
import { QuickLinksBlock } from '../../blocks/QuickLinksBlock/config'
import { Section } from '../../blocks/Section/config'
import { Gallery } from '../../blocks/Gallery/config'
import { Collapsible } from '../../blocks/Collapsible/config'
import { FileLink } from '../../blocks/FileLink/config'
import { ContactListing } from '../../blocks/ContactListing/config'
import { ArticleListing } from '../../blocks/ArticleListing/config'
import { Table } from '../../blocks/Table/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    defaultColumns: ['title', 'slug', 'pageType', 'updatedAt'],
    livePreview: {
      url: ({ data, req, locale }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          req,
          locale: locale?.code,
        }),
    },
    preview: (data, { req, locale }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        req,
        locale,
      }),
    useAsTitle: 'title',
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
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [
                Hero,
                Heading,
                CallToAction,
                Content,
                MediaBlock,
                FormBlock,
                LatestArticles,
                StatsBlock,
                QuickLinksBlock,
                Section,
                Gallery,
                Collapsible,
                FileLink,
                ContactListing,
                ArticleListing,
                Table,
              ],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
            MetaDescriptionField({}),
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
      name: 'pageType',
      type: 'select',
      defaultValue: 'default',
      options: [
        { label: 'Default Page', value: 'default' },
        { label: 'Article Index Page', value: 'articleIndex' },
        { label: 'Article Detail Page', value: 'articleDetail' },
        { label: 'Contact Index Page', value: 'contactIndex' },
        { label: 'Contact Detail Page', value: 'contactDetail' },
      ],
      admin: {
        position: 'sidebar',
        description:
          'Article Index/Detail: layout for article pages. Contact Index/Detail: layout for contact pages (use {{contact.fullName}}, {{contact.content}}, etc.).',
      },
    },
    {
      name: 'showBreadcrumbs',
      type: 'checkbox',
      defaultValue: false,
      label: 'Show Breadcrumbs',
      admin: {
        position: 'sidebar',
        description:
          'Display breadcrumb navigation above content based on this page\'s position in the navigation tree.',
      },
    },
    {
      name: 'showSideNav',
      type: 'checkbox',
      defaultValue: false,
      label: 'Show Side Navigation',
      admin: {
        position: 'sidebar',
        description: 'Display sidebar navigation showing sibling pages at the same level.',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField({ localized: true }),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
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
}
