import type { GlobalConfig } from 'payload'
import { authenticated } from '../../access/authenticated'

export const ArticleTranslations: GlobalConfig = {
  slug: 'article-translations',
  label: { en: 'Article Translations', sk: 'Preklady článkov' },
  access: {
    read: () => true,
    update: authenticated,
  },
  admin: {
    group: { en: 'Translations', sk: 'Preklady' },
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Detail Page', sk: 'Detailná stránka' },
          fields: [
            {
              name: 'breadcrumb',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Články', en: 'Articles' })[locale],
              label: { en: 'Breadcrumb', sk: 'Drobčeková navigácia' },
              admin: {
                description: {
                  en: 'Breadcrumb link text on article detail page',
                  sk: 'Text odkazu v drobčekovej navigácii na detaile článku',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Listing Page', sk: 'Výpisová stránka' },
          fields: [
            {
              name: 'listingHeading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Články', en: 'Articles' })[locale],
              label: { en: 'Page heading', sk: 'Nadpis stránky' },
              admin: {
                description: {
                  en: 'Main heading and browser tab title on article listing page',
                  sk: 'Hlavný nadpis a titulok záložky na výpise článkov',
                },
              },
            },
            {
              name: 'searchPlaceholder',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Hľadať články', en: 'Search articles' })[locale],
              label: { en: 'Search placeholder', sk: 'Placeholder vyhľadávania' },
              admin: {
                description: {
                  en: 'Placeholder text in the search input field',
                  sk: 'Zástupný text vo vyhľadávacom poli',
                },
              },
            },
            {
              name: 'datePublishedLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Dátum publikovania', en: 'Publication date' })[locale],
              label: { en: 'Date Published label', sk: 'Popis dátumu publikovania' },
              admin: {
                description: {
                  en: 'Label for the publication date filter',
                  sk: 'Popis pre filter dátumu publikovania',
                },
              },
            },
            {
              name: 'dateFromLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) => ({ sk: 'od', en: 'from' })[locale],
              label: { en: 'Date From label', sk: 'Popis dátumu od' },
              admin: {
                description: {
                  en: 'Label for the "from" date in date range filter',
                  sk: 'Popis pre dátum "od" v filtri rozsahu dátumov',
                },
              },
            },
            {
              name: 'dateToLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) => ({ sk: 'do', en: 'to' })[locale],
              label: { en: 'Date To label', sk: 'Popis dátumu do' },
              admin: {
                description: {
                  en: 'Label for the "to" date in date range filter',
                  sk: 'Popis pre dátum "do" v filtri rozsahu dátumov',
                },
              },
            },
            {
              name: 'noResults',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Žiadne články.', en: 'No articles found.' })[locale],
              label: { en: 'No results message', sk: 'Správa bez výsledkov' },
              admin: {
                description: {
                  en: 'Message shown when no articles match the filters',
                  sk: 'Správa zobrazená keď žiadne články nezodpovedajú filtrom',
                },
              },
            },
            {
              name: 'categoriesLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Kategórie', en: 'Categories' })[locale],
              label: { en: 'Categories label', sk: 'Popis kategórií' },
              admin: {
                description: {
                  en: 'Accessible label for the category filter group (used by screen readers)',
                  sk: 'Prístupný popis pre skupinu filtrov kategórií (používaný čítačkami obrazovky)',
                },
              },
            },
          ],
        },
      ],
    },
  ],
}
