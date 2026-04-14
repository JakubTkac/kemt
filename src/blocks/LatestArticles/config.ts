import type { Block } from 'payload'
import { styleOptionsNoNone } from '@/utilities/blockStyles'

export const LatestArticles: Block = {
  slug: 'latestArticles',
  imageURL: '/blocks/latest-articles.svg',
  interfaceName: 'LatestArticlesBlock',
  labels: {
    singular: { en: 'Latest Articles', sk: 'Najnovšie články' },
    plural: { en: 'Latest Articles', sk: 'Najnovšie články' },
  },
  admin: { group: { en: 'References', sk: 'Referencie' } },
  fields: [
    {
      name: 'cardStyle',
      type: 'select',
      label: { en: 'Card Style', sk: 'Štýl karty' },
      defaultValue: 'secondary',
      options: [...styleOptionsNoNone],
    },
    {
      name: 'buttonStyle',
      type: 'select',
      label: { en: 'Button Style', sk: 'Štýl tlačidla' },
      defaultValue: 'outline',
      options: [...styleOptionsNoNone],
    },
    {
      name: 'heading',
      type: 'text',
      label: { en: 'Heading', sk: 'Nadpis' },
      required: true,
      localized: true,
    },
    {
      name: 'viewAllLabel',
      type: 'text',
      label: { en: 'View All Button Label', sk: 'Popis tlačidla "Zobraziť všetky"' },
      localized: true,
      defaultValue: 'Všetky články',
    },
    {
      name: 'viewAllUrl',
      type: 'text',
      label: { en: 'View All URL', sk: 'URL pre "Zobraziť všetky"' },
      defaultValue: '/archive/clanky',
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'article-categories',
      label: { en: 'Article Category', sk: 'Kategória článku' },
      required: true,
      admin: {
        description: {
          en: 'Show latest articles from this category',
          sk: 'Zobraziť najnovšie články z tejto kategórie',
        },
      },
    },
    {
      name: 'limit',
      type: 'number',
      label: { en: 'Number of articles', sk: 'Počet článkov' },
      defaultValue: 3,
      min: 1,
      max: 6,
    },
  ],
}
