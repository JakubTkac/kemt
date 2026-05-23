import type { CollectionConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'
import { slugField } from 'payload'
import { payloadSlugify } from '../../utilities/toSlug'

export const ArticleCategories: CollectionConfig = {
  slug: 'article-categories',
  labels: {
    singular: { en: 'Article Category', sk: 'Kategória článku' },
    plural: { en: 'Article Categories', sk: 'Kategórie článkov' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug'],
    group: { en: 'Articles', sk: 'Články' },
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    slugField({ slugify: payloadSlugify }),
  ],
}
