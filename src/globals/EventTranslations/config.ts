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
              defaultValue: { sk: 'Udalosti', en: 'Events' },
              label: { en: 'Breadcrumb', sk: 'Drobčeková navigácia' },
            },
            {
              name: 'dateLabel',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Dátum', en: 'Date' },
              label: { en: 'Date label', sk: 'Popisok dátumu' },
            },
            {
              name: 'timeLabel',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Čas', en: 'Time' },
              label: { en: 'Time label', sk: 'Popisok času' },
            },
            {
              name: 'addToCalendar',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Pridať do kalendára', en: 'Add to calendar' },
              label: { en: 'Add to calendar button', sk: 'Tlačidlo pridať do kalendára' },
            },
            {
              name: 'relatedArticleHeading',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Súvisiaci článok', en: 'Related article' },
              label: { en: 'Related article heading', sk: 'Nadpis súvisiaceho článku' },
            },
            {
              name: 'relatedContactsHeading',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Súvisiace kontakty', en: 'Related contacts' },
              label: { en: 'Related contacts heading', sk: 'Nadpis súvisiacich kontaktov' },
            },
            {
              name: 'relatedSubjectsHeading',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Súvisiace predmety', en: 'Related subjects' },
              label: { en: 'Related subjects heading', sk: 'Nadpis súvisiacich predmetov' },
            },
            {
              name: 'notificationsHeading',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Notifikácie', en: 'Notifications' },
              label: { en: 'Notifications heading', sk: 'Nadpis notifikácií' },
            },
            {
              name: 'notificationsDescription',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Prihláste sa na odber udalosti a dostávajte upozornenia o zmenách.', en: 'Subscribe to this event and receive notifications about changes.' },
              label: { en: 'Notifications description', sk: 'Popis notifikácií' },
            },
            {
              name: 'emailPlaceholder',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Zadajte e-mail', en: 'Enter your email' },
              label: { en: 'Email placeholder', sk: 'Zástupný text emailu' },
            },
            {
              name: 'subscribeButton',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Odoberať udalosť', en: 'Subscribe to event' },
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
              defaultValue: { sk: 'Dnes', en: 'Today' },
              label: { en: 'Today button', sk: 'Tlačidlo dnes' },
            },
            {
              name: 'selectCalendars',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Vyberte kalendáre', en: 'Select calendars' },
              label: { en: 'Select calendars label', sk: 'Popisok výberu kalendárov' },
            },
            {
              name: 'fullscreenButton',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Kalendár na celú obrazovku', en: 'Fullscreen calendar' },
              label: { en: 'Fullscreen button', sk: 'Tlačidlo na celú obrazovku' },
            },
            {
              name: 'eventSingular',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'udalosť', en: 'event' },
              label: { en: 'Event (singular)', sk: 'Udalosť (jednotné číslo)' },
            },
            {
              name: 'eventPlural',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'udalosti', en: 'events' },
              label: { en: 'Events (plural)', sk: 'Udalosti (množné číslo)' },
            },
            {
              name: 'dayNames',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'ne,po,ut,st,št,pi,so', en: 'Sun,Mon,Tue,Wed,Thu,Fri,Sat' },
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
              defaultValue: { sk: 'január,február,marec,apríl,máj,jún,júl,august,september,október,november,december', en: 'January,February,March,April,May,June,July,August,September,October,November,December' },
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
              defaultValue: { sk: 'Detailný kalendár udalostí', en: 'Event calendar' },
              label: { en: 'Listing heading', sk: 'Nadpis výpisu' },
            },
            {
              name: 'searchPlaceholder',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Hľadať udalosti...', en: 'Search events...' },
              label: { en: 'Search placeholder', sk: 'Zástupný text vyhľadávania' },
            },
            {
              name: 'noResults',
              type: 'text',
              localized: true,
              defaultValue: { sk: 'Žiadne udalosti.', en: 'No events found.' },
              label: { en: 'No results message', sk: 'Správa žiadne výsledky' },
            },
          ],
        },
      ],
    },
  ],
}
