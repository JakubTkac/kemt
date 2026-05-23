import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { slugField, type TextField } from 'payload'
import { ensureUniqueSlug } from '../../hooks/ensureUniqueSlug'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { populateMeta } from '../../hooks/populateMeta'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { payloadSlugify } from '../../utilities/toSlug'
import { articleBlocks } from '../../fields/contentBlocks'
import { revalidateArticle, revalidateArticleDelete } from './hooks/revalidateArticle'
import { createPublishNewsletterHook } from '@/utilities/newsletter/createPublishHook'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: {
    singular: { en: 'Article', sk: 'Článok' },
    plural: { en: 'Articles', sk: 'Články' },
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
    heroImage: true,
    category: true,
    publishedAt: true,
  },
  forceSelect: {
    title: true,
    slug: true,
  },
  admin: {
    group: { en: 'Articles', sk: 'Články' },
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', 'updatedAt'],
    listSearchableFields: ['title', 'slug'],
    pagination: { defaultLimit: 25 },
    enableListViewSelectAPI: true,
    components: {
      beforeListTable: ['src/collections/Articles/ScrapeArticlesButton'],
    },
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'articles',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'articles',
        req,
      }),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      index: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Content', sk: 'Obsah' },
          fields: [
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
              label: { en: 'Hero Image', sk: 'Hlavný obrázok' },
            },
            {
              name: 'layout',
              type: 'blocks',
              blocks: articleBlocks,
              admin: {
                initCollapsed: true,
              },
            },
          ],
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
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({
              relationTo: 'media',
              overrides: {
                admin: {
                  description: {
                    en: 'By default, the hero image is used. Only upload if you want a different image for SEO.',
                    sk: 'Štandardne sa použije titulný obrázok. Nahrajte len ak chcete iný obrázok pre SEO.',
                  },
                },
              },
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
      name: 'category',
      type: 'relationship',
      relationTo: 'article-categories',
      required: true,
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'showNewsletterSection',
      type: 'checkbox',
      defaultValue: true,
      label: { en: 'Show newsletter signup', sk: 'Zobraziť prihlásenie na odber' },
      admin: {
        position: 'sidebar',
        description: {
          en: 'Show the newsletter subscription form at the bottom of this article page.',
          sk: 'Zobraziť prihlásenie na odber noviniek na konci detailu tohto článku.',
        },
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      required: true,
      index: true,
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    slugField({
      localized: true,
      slugify: payloadSlugify,
      overrides: (field) => {
        const slugTextField = field.fields[1] as TextField
        slugTextField.unique = false
        const existing = slugTextField.hooks?.beforeChange || []
        slugTextField.hooks = {
          ...slugTextField.hooks,
          beforeChange: [...existing, ensureUniqueSlug('articles')],
        }
        return field
      },
    }),
  ],
  hooks: {
    beforeChange: [populatePublishedAt, populateMeta],
    afterChange: [revalidateArticle, createPublishNewsletterHook('articles')],
    afterDelete: [revalidateArticleDelete],
  },
  versions: {
    drafts: {
      schedulePublish: true,
    },
    maxPerDoc: 5,
  },
}
