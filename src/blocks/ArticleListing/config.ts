import type { Block } from 'payload'

export const ArticleListing: Block = {
  slug: 'articleListing',
  imageURL: '/blocks/article-listing.svg',
  interfaceName: 'ArticleListingBlock',
  labels: {
    singular: { en: 'Article Listing', sk: 'Zoznam článkov' },
    plural: { en: 'Article Listings', sk: 'Zoznamy článkov' },
  },
  admin: { group: { en: 'References', sk: 'Referencie' } },
  fields: [
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      required: true,
      localized: true,
      defaultValue: 'Články',
    },
    {
      name: 'searchPlaceholder',
      type: 'text',
      label: { en: 'Search Placeholder', sk: 'Zástupný text vyhľadávania' },
      localized: true,
      defaultValue: 'Hľadať články',
    },
    {
      name: 'datePublishedLabel',
      type: 'text',
      label: { en: '"Publication date" label', sk: 'Popis "Dátum publikovania"' },
      localized: true,
      defaultValue: 'Dátum publikovania',
    },
    {
      name: 'dateFromLabel',
      type: 'text',
      label: { en: '"From" label', sk: 'Popis "od"' },
      localized: true,
      defaultValue: 'od',
    },
    {
      name: 'dateToLabel',
      type: 'text',
      label: { en: '"To" label', sk: 'Popis "do"' },
      localized: true,
      defaultValue: 'do',
    },
    {
      name: 'noResultsLabel',
      type: 'text',
      label: { en: '"No results" message', sk: 'Správa "Žiadne výsledky"' },
      localized: true,
      defaultValue: 'Žiadne články.',
    },
    {
      name: 'perPage',
      type: 'number',
      label: { en: 'Articles per page', sk: 'Článkov na stránku' },
      defaultValue: 12,
      min: 1,
      max: 50,
    },
    {
      name: 'rssUrl',
      type: 'text',
      label: { en: 'RSS Feed URL', sk: 'URL RSS kanála' },
    },
  ],
}
