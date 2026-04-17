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
      defaultValue: ({ locale }: { locale: string }) =>
        ({ sk: 'Všetky články', en: 'All articles' })[locale] || 'Všetky články',
    },
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'article-categories',
      label: { en: 'Article Category', sk: 'Kategória článku' },
      admin: {
        description: {
          en: 'Optional. If empty, shows the newest articles from all categories.',
          sk: 'Voliteľné. Ak je prázdne, zobrazia sa najnovšie články zo všetkých kategórií.',
        },
      },
    },
    {
      name: 'limit',
      type: 'number',
      label: { en: 'Number of articles', sk: 'Počet článkov' },
      defaultValue: 3,
      min: 1,
    },
  ],
}
