import type { GlobalConfig } from 'payload'
import { authenticated } from '../../access/authenticated'

export const ContactTranslations: GlobalConfig = {
  slug: 'contact-translations',
  label: { en: 'Contact Translations', sk: 'Preklady kontaktov' },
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
                ({ sk: 'Kontakty', en: 'Contacts' })[locale],
              label: { en: 'Breadcrumb', sk: 'Drobčeková navigácia' },
              admin: {
                description: {
                  en: 'Breadcrumb link text on contact detail page',
                  sk: 'Text odkazu v drobčekovej navigácii na detaile kontaktu',
                },
              },
            },
            {
              name: 'contactDetailsHeading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Kontaktné údaje', en: 'Contact details' })[locale],
              label: { en: 'Contact Details heading', sk: 'Nadpis kontaktných údajov' },
              admin: {
                description: {
                  en: 'Section heading for contact details (phone, email, office)',
                  sk: 'Nadpis sekcie kontaktných údajov (telefón, email, kancelária)',
                },
              },
            },
            {
              name: 'phoneNumberLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Telefónne číslo', en: 'Phone number' })[locale],
              label: { en: 'Phone Number label', sk: 'Popis telefónneho čísla' },
              admin: {
                description: {
                  en: 'Field label for phone number in contact details',
                  sk: 'Popis poľa telefónneho čísla v kontaktných údajoch',
                },
              },
            },
            {
              name: 'emailLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'E-mail', en: 'Email' })[locale],
              label: { en: 'Email label', sk: 'Popis e-mailu' },
              admin: {
                description: {
                  en: 'Field label for email address in contact details',
                  sk: 'Popis poľa e-mailovej adresy v kontaktných údajoch',
                },
              },
            },
            {
              name: 'officeLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Kancelária', en: 'Office' })[locale],
              label: { en: 'Office label', sk: 'Popis kancelárie' },
              admin: {
                description: {
                  en: 'Field label for office location in contact details',
                  sk: 'Popis poľa umiestnenia kancelárie v kontaktných údajoch',
                },
              },
            },
            {
              name: 'publicationsHeading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Publikácie', en: 'Publications' })[locale],
              label: { en: 'Publications heading', sk: 'Nadpis publikácií' },
              admin: {
                description: {
                  en: 'Section heading for publications list on contact detail',
                  sk: 'Nadpis sekcie zoznamu publikácií na detaile kontaktu',
                },
              },
            },
            {
              name: 'taughtSubjectsHeading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Vyučované predmety', en: 'Taught subjects' })[locale],
              label: { en: 'Taught Subjects heading', sk: 'Nadpis vyučovaných predmetov' },
              admin: {
                description: {
                  en: 'Section heading for taught subjects on contact detail',
                  sk: 'Nadpis sekcie vyučovaných predmetov na detaile kontaktu',
                },
              },
            },
            {
              name: 'scheduleHeading',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Rozvrh', en: 'Schedule' })[locale],
              label: { en: 'Schedule heading', sk: 'Nadpis rozvrhu' },
              admin: {
                description: {
                  en: 'Section heading for schedule on contact detail page',
                  sk: 'Nadpis sekcie rozvrhu na detaile kontaktu',
                },
              },
            },
            {
              name: 'scheduleDayLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) => ({ sk: 'Deň', en: 'Day' })[locale],
              label: { en: 'Day column header', sk: 'Hlavička stĺpca dní' },
            },
            {
              name: 'scheduleTypeLecture',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Prednáška', en: 'Lecture' })[locale],
              label: { en: 'Lecture type label', sk: 'Popis typu Prednáška' },
            },
            {
              name: 'scheduleTypeLab',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Laboratórne cvičenie', en: 'Lab' })[locale],
              label: { en: 'Lab type label', sk: 'Popis typu Laboratórne cvičenie' },
            },
            {
              name: 'scheduleTypeNumerical',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Numerické cvičenie', en: 'Numerical Exercise' })[locale],
              label: { en: 'Numerical exercise type label', sk: 'Popis typu Numerické cvičenie' },
            },
            {
              name: 'scheduleTypeSeminar',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Seminár', en: 'Seminar' })[locale],
              label: { en: 'Seminar type label', sk: 'Popis typu Seminár' },
            },
            {
              name: 'scheduleTypeProject',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Projektová práca', en: 'Project Work' })[locale],
              label: { en: 'Project work type label', sk: 'Popis typu Projektová práca' },
            },
            {
              name: 'scheduleLoadError',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nepodarilo sa načítať rozvrh', en: 'Failed to load schedule' })[locale],
              label: { en: 'Schedule load error', sk: 'Chyba načítania rozvrhu' },
            },
            {
              name: 'scheduleNotAvailable',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Rozvrh nie je k dispozícii', en: 'Schedule not available' })[locale],
              label: { en: 'Schedule not available', sk: 'Rozvrh nie je k dispozícii' },
            },
            {
              name: 'scheduleNoClasses',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Žiadne hodiny v rozvrhu', en: 'No classes in schedule' })[locale],
              label: { en: 'No classes message', sk: 'Správa o žiadnych hodinách' },
            },
            {
              name: 'scheduleSource',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zdroj', en: 'Source' })[locale],
              label: { en: 'Source label', sk: 'Popis zdroja' },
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
                ({ sk: 'Kontakty', en: 'Contacts' })[locale],
              label: { en: 'Page heading', sk: 'Nadpis stránky' },
              admin: {
                description: {
                  en: 'Main heading and browser tab title on contact listing page',
                  sk: 'Hlavný nadpis a titulok záložky na výpise kontaktov',
                },
              },
            },
            {
              name: 'searchPlaceholder',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Hľadať kontakt...', en: 'Search contacts...' })[locale],
              label: { en: 'Search placeholder', sk: 'Placeholder vyhľadávania' },
              admin: {
                description: {
                  en: 'Placeholder text in the search input field',
                  sk: 'Zástupný text vo vyhľadávacom poli',
                },
              },
            },
            {
              name: 'uncategorizedLabel',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nezaradené', en: 'Uncategorized' })[locale],
              label: { en: 'Uncategorized label', sk: 'Popis nezaradených' },
              admin: {
                description: {
                  en: 'Category label for contacts without a category',
                  sk: 'Popis kategórie pre kontakty bez kategórie',
                },
              },
            },
            {
              name: 'noResults',
              type: 'text',
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Žiadne kontakty.', en: 'No contacts found.' })[locale],
              label: { en: 'No results message', sk: 'Správa bez výsledkov' },
              admin: {
                description: {
                  en: 'Message shown when no contacts match the search',
                  sk: 'Správa zobrazená keď žiadne kontakty nezodpovedajú vyhľadávaniu',
                },
              },
            },
          ],
        },
      ],
    },
  ],
}
