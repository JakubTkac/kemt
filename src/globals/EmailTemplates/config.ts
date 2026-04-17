import type { GlobalConfig } from 'payload'
import { authenticated } from '../../access/authenticated'
import { createBlockEditor } from '@/fields/blockLexical'

const defaultEditor = createBlockEditor({ noInlineBlocks: true, headings: [] })

export const EmailTemplates: GlobalConfig = {
  slug: 'email-templates',
  label: { en: 'Email Templates', sk: 'E-mailové šablóny' },
  access: {
    read: authenticated,
    update: authenticated,
  },
  admin: {
    group: { en: 'Settings', sk: 'Nastavenia' },
    description: {
      en: 'Editable copy for newsletter emails. Supports placeholders: {{title}}, {{url}}, {{unsubscribeUrl}}, {{confirmUrl}}, {{dateRange}}, {{categoryName}}, {{siteName}}.',
      sk: 'Upraviteľný text e-mailov. Podporuje premenné: {{title}}, {{url}}, {{unsubscribeUrl}}, {{confirmUrl}}, {{dateRange}}, {{categoryName}}, {{siteName}}.',
    },
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Confirmation', sk: 'Potvrdenie' },
          description: {
            en: 'Sent after signup — user must click the link to confirm (double opt-in).',
            sk: 'Odoslané po prihlásení — používateľ musí potvrdiť kliknutím na odkaz (double opt-in).',
          },
          fields: [
            {
              name: 'confirmationSubject',
              type: 'text',
              required: true,
              localized: true,
              label: { en: 'Subject', sk: 'Predmet' },
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Potvrďte odber noviniek', en: 'Confirm your subscription' })[locale],
            },
            {
              name: 'confirmationIntro',
              type: 'richText',
              localized: true,
              editor: defaultEditor,
              label: { en: 'Intro content', sk: 'Úvodný text' },
            },
            {
              name: 'confirmationCta',
              type: 'text',
              localized: true,
              label: { en: 'Confirm button', sk: 'Tlačidlo potvrdiť' },
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Potvrdiť odber', en: 'Confirm subscription' })[locale],
            },
          ],
        },
        {
          label: { en: 'Event Published', sk: 'Zverejnená udalosť' },
          description: {
            en: 'Sent to event subscribers when the event transitions to published.',
            sk: 'Odoslané odberateľom udalosti pri jej zverejnení.',
          },
          fields: [
            {
              name: 'eventPublishedSubject',
              type: 'text',
              required: true,
              localized: true,
              label: { en: 'Subject', sk: 'Predmet' },
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Udalosť: {{title}}', en: 'Event: {{title}}' })[locale],
            },
            {
              name: 'eventPublishedIntro',
              type: 'richText',
              localized: true,
              editor: defaultEditor,
              label: { en: 'Intro content', sk: 'Úvodný text' },
            },
            {
              name: 'eventPublishedCta',
              type: 'text',
              localized: true,
              label: { en: 'Detail button', sk: 'Tlačidlo detailu' },
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zobraziť udalosť', en: 'View event' })[locale],
            },
          ],
        },
        {
          label: { en: 'Event Updated', sk: 'Zmenená udalosť' },
          description: {
            en: 'Sent to subscribers of a specific event when its date, time or all-day flag changes.',
            sk: 'Odoslané odberateľom konkrétnej udalosti pri zmene dátumu, času alebo príznaku celý deň.',
          },
          fields: [
            {
              name: 'eventUpdatedSubject',
              type: 'text',
              required: true,
              localized: true,
              label: { en: 'Subject', sk: 'Predmet' },
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zmena termínu: {{title}}', en: 'Date/time change: {{title}}' })[locale],
            },
            {
              name: 'eventUpdatedIntro',
              type: 'richText',
              localized: true,
              editor: defaultEditor,
              label: { en: 'Intro content', sk: 'Úvodný text' },
            },
            {
              name: 'eventUpdatedCta',
              type: 'text',
              localized: true,
              label: { en: 'Detail button', sk: 'Tlačidlo detailu' },
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Zobraziť aktualizované detaily', en: 'View updated details' })[locale],
            },
          ],
        },
        {
          label: { en: 'Article Published', sk: 'Zverejnený článok' },
          description: {
            en: 'Sent to article subscribers (all + category) when an article transitions to published.',
            sk: 'Odoslané odberateľom (všetky + kategória) pri zverejnení článku.',
          },
          fields: [
            {
              name: 'articlePublishedSubject',
              type: 'text',
              required: true,
              localized: true,
              label: { en: 'Subject', sk: 'Predmet' },
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Nový článok: {{title}}', en: 'New article: {{title}}' })[locale],
            },
            {
              name: 'articlePublishedIntro',
              type: 'richText',
              localized: true,
              editor: defaultEditor,
              label: { en: 'Intro content', sk: 'Úvodný text' },
            },
            {
              name: 'articlePublishedCta',
              type: 'text',
              localized: true,
              label: { en: 'Detail button', sk: 'Tlačidlo detailu' },
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Čítať článok', en: 'Read article' })[locale],
            },
          ],
        },
        {
          label: { en: 'Shared', sk: 'Spoločné' },
          description: {
            en: 'Footer text and unsubscribe link label appended to every email.',
            sk: 'Text päty a odkaz na odhlásenie pripojené ku každému e-mailu.',
          },
          fields: [
            {
              name: 'footerText',
              type: 'richText',
              localized: true,
              editor: defaultEditor,
              label: { en: 'Footer text', sk: 'Text päty' },
              admin: {
                description: {
                  en: 'Short disclaimer / signature shown at the bottom of every email.',
                  sk: 'Krátky text / podpis zobrazený na konci každého e-mailu.',
                },
              },
            },
            {
              name: 'unsubscribeLabel',
              type: 'text',
              localized: true,
              label: { en: 'Unsubscribe link label', sk: 'Popisok odkazu na odhlásenie' },
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Odhlásiť odber', en: 'Unsubscribe' })[locale],
            },
          ],
        },
      ],
    },
  ],
}
