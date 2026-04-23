import type { Field, GlobalConfig } from 'payload'

type ArchiveSeoGroup = {
  name: string
  en: string
  sk: string
}

const archiveSeoGroup = ({ name, en, sk }: ArchiveSeoGroup): Field => ({
  name,
  type: 'group',
  label: { en, sk },
  fields: [
    {
      name: 'metaTitle',
      type: 'text',
      label: { en: 'Meta title', sk: 'Meta titulok' },
      localized: true,
      admin: {
        description: {
          en: 'Shown in browser tab and search results. Leave empty to use listing heading.',
          sk: 'Zobrazí sa v záložke prehliadača a vo výsledkoch vyhľadávania. Nechajte prázdne pre použitie nadpisu výpisu.',
        },
      },
    },
    {
      name: 'metaDescription',
      type: 'textarea',
      label: { en: 'Meta description', sk: 'Meta popis' },
      localized: true,
      admin: {
        description: {
          en: 'Short summary for search results and social share cards (max ~160 chars).',
          sk: 'Krátky popis pre výsledky vyhľadávania a sociálne siete (max ~160 znakov).',
        },
      },
    },
    {
      name: 'ogImage',
      type: 'upload',
      relationTo: 'media',
      label: { en: 'OG image', sk: 'OG obrázok' },
      admin: {
        description: {
          en: 'Social share image (1200x630 recommended). Falls back to default OG image.',
          sk: 'Obrázok pre zdieľanie na sociálnych sieťach (odporúčané 1200x630). Ak nie je nastavený, použije sa predvolený OG obrázok.',
        },
      },
    },
  ],
})

export const WebsiteSettings: GlobalConfig = {
  slug: 'website-settings',
  access: {
    read: () => true,
  },
  admin: {
    group: { en: 'Settings', sk: 'Nastavenia' },
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'General', sk: 'Všeobecné' },
          fields: [
            {
              name: 'departmentName',
              type: 'text',
              label: { en: 'Department Abbreviation', sk: 'Skratka katedry' },
              required: true,
              defaultValue: 'KPS',
              admin: {
                description: {
                  en: 'Short name used in SEO titles (e.g. "Page Title | KPS"), Open Graph, and metadata',
                  sk: 'Krátky názov použitý v SEO titulkoch (napr. "Názov stránky | KPS"), Open Graph a metadátach',
                },
              },
            },
            {
              name: 'departmentFullName',
              type: 'text',
              label: { en: 'Department Full Name', sk: 'Celý názov katedry' },
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({ sk: 'Katedra počítačových sietí', en: 'Department of Computer Networks' })[
                  locale
                ],
              admin: {
                description: {
                  en: 'Full name for Open Graph site name and other places',
                  sk: 'Celý názov pre Open Graph a ďalšie miesta',
                },
              },
            },
            {
              name: 'favicon',
              type: 'upload',
              relationTo: 'media',
              label: { en: 'Favicon', sk: 'Favicon' },
              admin: {
                description: {
                  en: 'Browser tab icon. Recommended: 32x32 PNG or SVG',
                  sk: 'Ikona v záložke prehliadača. Odporúčané: 32x32 PNG alebo SVG',
                },
              },
            },
            {
              name: 'defaultOgImage',
              type: 'upload',
              relationTo: 'media',
              label: { en: 'Default OG Image', sk: 'Predvolený OG obrázok' },
              admin: {
                description: {
                  en: 'Default image shown when sharing pages on social media (1200x630 recommended). Used when page has no specific image.',
                  sk: 'Predvolený obrázok pri zdieľaní stránok na sociálnych sieťach (odporúčané 1200x630). Použije sa, keď stránka nemá vlastný obrázok.',
                },
              },
            },
            {
              name: 'privacyPolicyUrl',
              type: 'text',
              label: { en: 'Privacy Policy URL', sk: 'URL podmienok ochrany súkromia' },
              admin: {
                description: {
                  en: 'Link to privacy policy page (e.g. /podmienky-ochrany-sukromia or external URL). Shown in footer.',
                  sk: 'Odkaz na stránku s podmienkami ochrany súkromia (napr. /podmienky-ochrany-sukromia alebo externý odkaz). Zobrazí sa v päte.',
                },
              },
            },
          ],
        },
        {
          label: { en: 'SEO & Analytics', sk: 'SEO a analytika' },
          fields: [
            {
              name: 'metaDescription',
              type: 'textarea',
              label: { en: 'Default Meta Description', sk: 'Predvolený meta popis' },
              localized: true,
              defaultValue: ({ locale }: { locale: string }) =>
                ({
                  sk: 'Katedra počítačových sietí | KPS | Fakulta elektrotechniky a informatiky | FEI | TUKE',
                  en: 'Department of Computer Networks | DCN | Faculty of Electrical Engineering and Informatics | FEI | TUKE',
                })[locale],
              admin: {
                description: {
                  en: 'Fallback description for pages without their own meta description',
                  sk: 'Záložný popis pre stránky bez vlastného meta popisu',
                },
              },
            },
            {
              name: 'googleAnalyticsId',
              type: 'text',
              label: { en: 'Google Analytics ID', sk: 'Google Analytics ID' },
              admin: {
                placeholder: 'G-XXXXXXXXXX',
                description: {
                  en: 'Google Analytics 4 Measurement ID. Leave empty to disable.',
                  sk: 'Google Analytics 4 Measurement ID. Nechajte prázdne pre deaktiváciu.',
                },
              },
            },
          ],
        },
        {
          label: { en: 'Archive Listings SEO', sk: 'SEO archívnych výpisov' },
          description: {
            en: 'SEO metadata for archive listing pages (/archive/articles, /archive/contacts, …). Used only when no custom Page with a matching pageType exists.',
            sk: 'SEO metadáta pre archívne výpisy (/archive/clanky, /archive/kontakty, …). Použijú sa len ak neexistuje vlastná stránka s daným typom.',
          },
          fields: [
            archiveSeoGroup({
              name: 'archiveArticles',
              en: 'Articles listing',
              sk: 'Výpis článkov',
            }),
            archiveSeoGroup({
              name: 'archiveContacts',
              en: 'Contacts listing',
              sk: 'Výpis kontaktov',
            }),
            archiveSeoGroup({
              name: 'archiveSubjects',
              en: 'Subjects listing',
              sk: 'Výpis predmetov',
            }),
            archiveSeoGroup({ name: 'archiveEvents', en: 'Events listing', sk: 'Výpis udalostí' }),
          ],
        },
      ],
    },
  ],
}
