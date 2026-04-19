import type { GlobalConfig } from 'payload'
import { authenticated } from '../../access/authenticated'

export const BlockTranslations: GlobalConfig = {
  slug: 'block-translations',
  label: { en: 'Block Translations', sk: 'Preklady blokov' },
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
          label: { en: 'Map', sk: 'Mapa' },
          fields: [
            {
              name: 'mapPlaceholderTitle',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Mapa', en: 'Map' })[locale],
              label: { en: 'Placeholder title', sk: 'Nadpis zástupcu' },
            },
            {
              name: 'mapDeferredDescription',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Interaktívnu mapu načítame až na vyžiadanie, aby sa stránka načítala rýchlejšie.',
                  en: 'We load the interactive map only on demand to keep the page fast.',
                })[locale],
              label: { en: 'Deferred loading description', sk: 'Popis odloženého načítania' },
            },
            {
              name: 'mapLoadButtonLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Načítať mapu', en: 'Load map' })[locale],
              label: { en: 'Load map button label', sk: 'Popis tlačidla načítať mapu' },
            },
            {
              name: 'mapOpenExternalLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Otvoriť v Google Maps', en: 'Open in Google Maps' })[locale],
              label: { en: 'Open in Google Maps label', sk: 'Popis odkazu na Google Maps' },
            },
          ],
        },
      ],
    },
  ],
}
