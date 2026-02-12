import type { Block } from 'payload'

export const LatestArticles: Block = {
  slug: 'latestArticles',
  interfaceName: 'LatestArticlesBlock',
  labels: {
    singular: 'Latest Articles',
    plural: 'Latest Articles',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      required: true,
      localized: true,
    },
    {
      name: 'viewAllLabel',
      type: 'text',
      label: 'View All Button Label',
      localized: true,
      defaultValue: 'Všetky články',
    },
    {
      name: 'viewAllUrl',
      type: 'text',
      label: 'View All URL',
      defaultValue: '/articles',
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'article-categories',
      label: 'Article Category',
      required: true,
      admin: {
        description: 'Show latest articles from this category',
      },
    },
    {
      name: 'limit',
      type: 'number',
      label: 'Number of articles',
      defaultValue: 3,
      min: 1,
      max: 6,
    },
  ],
}
