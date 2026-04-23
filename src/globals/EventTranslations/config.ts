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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Udalosti', en: 'Events' })[locale],
              label: { en: 'Breadcrumb', sk: 'Drobčeková navigácia' },
            },
            {
              name: 'dateLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Dátum', en: 'Date' })[locale],
              label: { en: 'Date label', sk: 'Popisok dátumu' },
            },
            {
              name: 'timeLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) => ({ sk: 'Čas', en: 'Time' })[locale],
              label: { en: 'Time label', sk: 'Popisok času' },
            },
            {
              name: 'addToCalendar',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Pridať do kalendára', en: 'Add to calendar' })[locale],
              label: { en: 'Add to calendar button', sk: 'Tlačidlo pridať do kalendára' },
            },
            {
              name: 'relatedArticleHeading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Súvisiaci článok', en: 'Related article' })[locale],
              label: { en: 'Related article heading', sk: 'Nadpis súvisiaceho článku' },
            },
            {
              name: 'relatedContactsHeading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Súvisiace kontakty', en: 'Related contacts' })[locale],
              label: { en: 'Related contacts heading', sk: 'Nadpis súvisiacich kontaktov' },
            },
            {
              name: 'relatedSubjectsHeading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Súvisiace predmety', en: 'Related subjects' })[locale],
              label: { en: 'Related subjects heading', sk: 'Nadpis súvisiacich predmetov' },
            },
            {
              name: 'notificationsHeading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Notifikácie', en: 'Notifications' })[locale],
              label: { en: 'Notifications heading', sk: 'Nadpis notifikácií' },
            },
            {
              name: 'notificationsDescription',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Prihláste sa na odber udalosti a dostávajte upozornenia o zmenách.',
                  en: 'Subscribe to this event and receive notifications about changes.',
                })[locale],
              label: { en: 'Notifications description', sk: 'Popis notifikácií' },
            },
            {
              name: 'emailPlaceholder',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zadajte e-mail', en: 'Enter your email' })[locale],
              label: { en: 'Email placeholder', sk: 'Zástupný text emailu' },
            },
            {
              name: 'subscribeButton',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Odoberať udalosť', en: 'Subscribe to event' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Dnes', en: 'Today' })[locale],
              label: { en: 'Today button', sk: 'Tlačidlo dnes' },
            },
            {
              name: 'selectCalendars',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Vyberte kalendáre', en: 'Select calendars' })[locale],
              label: { en: 'Select calendars label', sk: 'Popisok výberu kalendárov' },
            },
            {
              name: 'fullscreenButton',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Kalendár na celú obrazovku', en: 'Fullscreen calendar' })[locale],
              label: { en: 'Fullscreen button', sk: 'Tlačidlo na celú obrazovku' },
            },
            {
              name: 'eventSingular',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'udalosť', en: 'event' })[locale],
              label: { en: 'Event (singular)', sk: 'Udalosť (jednotné číslo)' },
            },
            {
              name: 'eventPlural',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'udalosti', en: 'events' })[locale],
              label: { en: 'Events (plural)', sk: 'Udalosti (množné číslo)' },
            },
            {
              name: 'dayNames',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'ne,po,ut,st,št,pi,so', en: 'Sun,Mon,Tue,Wed,Thu,Fri,Sat' })[locale],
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
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'január,február,marec,apríl,máj,jún,júl,august,september,október,november,december',
                  en: 'January,February,March,April,May,June,July,August,September,October,November,December',
                })[locale],
              label: {
                en: 'Month names (comma-separated)',
                sk: 'Názvy mesiacov (oddelené čiarkou)',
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
                ({ sk: 'Detailný kalendár udalostí', en: 'Event calendar' })[locale],
              label: { en: 'Listing heading', sk: 'Nadpis výpisu' },
            },
            {
              name: 'searchPlaceholder',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Hľadať udalosti...', en: 'Search events...' })[locale],
              label: { en: 'Search placeholder', sk: 'Zástupný text vyhľadávania' },
            },
            {
              name: 'noResults',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Žiadne udalosti.', en: 'No events found.' })[locale],
              label: { en: 'No results message', sk: 'Správa žiadne výsledky' },
            },
          ],
        },
      ],
    },
  ],
}
