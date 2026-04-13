import type { GlobalConfig } from 'payload'
import { authenticated } from '../../access/authenticated'

export const EventTranslations: GlobalConfig = {
  slug: 'event-translations',
  label: { en: 'Event Translations', sk: 'Preklady udalostí' },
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
              defaultValue: 'Udalosti',
              label: { en: 'Breadcrumb', sk: 'Drobčeková navigácia' },
            },
            {
              name: 'dateLabel',
              type: 'text',
              localized: true,
              defaultValue: 'Dátum',
              label: { en: 'Date label', sk: 'Popisok dátumu' },
            },
            {
              name: 'timeLabel',
              type: 'text',
              localized: true,
              defaultValue: 'Čas',
              label: { en: 'Time label', sk: 'Popisok času' },
            },
            {
              name: 'addToCalendar',
              type: 'text',
              localized: true,
              defaultValue: 'Pridať do kalendára',
              label: { en: 'Add to calendar button', sk: 'Tlačidlo pridať do kalendára' },
            },
            {
              name: 'relatedArticleHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Súvisiaci článok',
              label: { en: 'Related article heading', sk: 'Nadpis súvisiaceho článku' },
            },
            {
              name: 'relatedContactsHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Súvisiace kontakty',
              label: { en: 'Related contacts heading', sk: 'Nadpis súvisiacich kontaktov' },
            },
            {
              name: 'relatedSubjectsHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Súvisiace predmety',
              label: { en: 'Related subjects heading', sk: 'Nadpis súvisiacich predmetov' },
            },
            {
              name: 'notificationsHeading',
              type: 'text',
              localized: true,
              defaultValue: 'Notifikácie',
              label: { en: 'Notifications heading', sk: 'Nadpis notifikácií' },
            },
            {
              name: 'notificationsDescription',
              type: 'text',
              localized: true,
              defaultValue: 'Prihláste sa na odber udalosti a dostávajte upozornenia o zmenách.',
              label: { en: 'Notifications description', sk: 'Popis notifikácií' },
            },
            {
              name: 'emailPlaceholder',
              type: 'text',
              localized: true,
              defaultValue: 'Zadajte e-mail',
              label: { en: 'Email placeholder', sk: 'Zástupný text emailu' },
            },
            {
              name: 'subscribeButton',
              type: 'text',
              localized: true,
              defaultValue: 'Odoberať udalosť',
              label: { en: 'Subscribe button', sk: 'Tlačidlo odoberať' },
            },
          ],
        },
        {
          label: { en: 'Calendar', sk: 'Kalendár' },
          fields: [
            {
              name: 'todayButton',
              type: 'text',
              localized: true,
              defaultValue: 'Dnes',
              label: { en: 'Today button', sk: 'Tlačidlo dnes' },
            },
            {
              name: 'selectCalendars',
              type: 'text',
              localized: true,
              defaultValue: 'Vyberte kalendáre',
              label: { en: 'Select calendars label', sk: 'Popisok výberu kalendárov' },
            },
            {
              name: 'fullscreenButton',
              type: 'text',
              localized: true,
              defaultValue: 'Kalendár na celú obrazovku',
              label: { en: 'Fullscreen button', sk: 'Tlačidlo na celú obrazovku' },
            },
            {
              name: 'eventSingular',
              type: 'text',
              localized: true,
              defaultValue: 'udalosť',
              label: { en: 'Event (singular)', sk: 'Udalosť (jednotné číslo)' },
            },
            {
              name: 'eventPlural',
              type: 'text',
              localized: true,
              defaultValue: 'udalosti',
              label: { en: 'Events (plural)', sk: 'Udalosti (množné číslo)' },
            },
            {
              name: 'dayNames',
              type: 'text',
              localized: true,
              defaultValue: 'ne,po,ut,st,št,pi,so',
              label: { en: 'Day names (comma-separated)', sk: 'Názvy dní (oddelené čiarkou)' },
              admin: {
                description: {
                  en: 'Short day names starting from Sunday, comma-separated.',
                  sk: 'Krátke názvy dní od nedele, oddelené čiarkou.',
                },
              },
            },
            {
              name: 'monthNames',
              type: 'text',
              localized: true,
              defaultValue: 'január,február,marec,apríl,máj,jún,júl,august,september,október,november,december',
              label: { en: 'Month names (comma-separated)', sk: 'Názvy mesiacov (oddelené čiarkou)' },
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
              defaultValue: 'Detailný kalendár udalostí',
              label: { en: 'Listing heading', sk: 'Nadpis výpisu' },
            },
            {
              name: 'searchPlaceholder',
              type: 'text',
              localized: true,
              defaultValue: 'Hľadať udalosti...',
              label: { en: 'Search placeholder', sk: 'Zástupný text vyhľadávania' },
            },
            {
              name: 'noResults',
              type: 'text',
              localized: true,
              defaultValue: 'Žiadne udalosti.',
              label: { en: 'No results message', sk: 'Správa žiadne výsledky' },
            },
          ],
        },
      ],
    },
  ],
}
