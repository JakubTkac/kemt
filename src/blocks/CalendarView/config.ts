import type { Block } from 'payload'

export const CalendarView: Block = {
  slug: 'calendarView',
  imageURL: '/blocks/calendar-view.svg',
  interfaceName: 'CalendarViewBlock',
  labels: {
    singular: { en: 'Calendar View', sk: 'Zobrazenie kalendára' },
    plural: { en: 'Calendar Views', sk: 'Zobrazenia kalendára' },
  },
  admin: { group: { en: 'Interactive', sk: 'Interaktívne' } },
  fields: [
    {
      name: 'calendars',
      type: 'relationship',
      relationTo: 'calendars',
      hasMany: true,
      label: { en: 'Calendars to show', sk: 'Kalendáre na zobrazenie' },
      admin: {
        description: {
          en: 'Select which calendars to include. Leave empty for all.',
          sk: 'Vyberte kalendáre na zahrnutie. Nechajte prázdne pre všetky.',
        },
      },
    },
    {
      name: 'showSelector',
      type: 'checkbox',
      label: { en: 'Show calendar selector', sk: 'Zobraziť výber kalendárov' },
      defaultValue: true,
      admin: {
        description: {
          en: 'Let visitors toggle which calendars are visible.',
          sk: 'Umožniť návštevníkom prepínať viditeľnosť kalendárov.',
        },
      },
    },
    {
      name: 'showFullscreenButton',
      type: 'checkbox',
      label: { en: 'Show fullscreen button', sk: 'Zobraziť tlačidlo na celú obrazovku' },
      defaultValue: false,
    },
  ],
}
