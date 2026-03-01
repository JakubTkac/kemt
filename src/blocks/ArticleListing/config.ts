import type { Block } from 'payload'

export const ArticleListing: Block = {
  slug: 'articleListing',
  interfaceName: 'ArticleListingBlock',
  labels: {
    singular: 'Article Listing',
    plural: 'Article Listings',
  },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      required: true,
      localized: true,
      defaultValue: 'Články',
    },
    {
      name: 'searchPlaceholder',
      type: 'text',
      label: 'Search Placeholder',
      localized: true,
      defaultValue: 'Hľadať články',
    },
    {
      name: 'datePublishedLabel',
      type: 'text',
      label: '"Publication date" label',
      localized: true,
      defaultValue: 'Dátum publikovania',
    },
    {
      name: 'dateFromLabel',
      type: 'text',
      label: '"From" label',
      localized: true,
      defaultValue: 'od',
    },
    {
      name: 'dateToLabel',
      type: 'text',
      label: '"To" label',
      localized: true,
      defaultValue: 'do',
    },
    {
      name: 'noResultsLabel',
      type: 'text',
      label: '"No results" message',
      localized: true,
      defaultValue: 'Žiadne články.',
    },
    {
      name: 'perPage',
      type: 'number',
      label: 'Articles per page',
      defaultValue: 12,
      min: 1,
      max: 50,
    },
    {
      name: 'rssUrl',
      type: 'text',
      label: 'RSS Feed URL',
    },
  ],
}
