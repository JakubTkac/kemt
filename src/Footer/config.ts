import type { GlobalConfig } from 'payload'
import { revalidateFooter } from './hooks/revalidateFooter'
import { link } from '@/fields/link'
import { createBlockEditor } from '@/fields/blockLexical'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  admin: {
    group: { en: 'Layout', sk: 'Rozloženie' },
    livePreview: {
      url: ({ locale }) => {
        return `${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}?locale=${locale?.code || 'sk'}`
      },
    },
  },
  fields: [
    // Top Section - Logo and Title
    {
      type: 'group',
      name: 'branding',
      label: { en: 'Branding', sk: 'Branding' },
      fields: [
        {
          name: 'logo',
          type: 'upload',
          relationTo: 'media',
          required: true,
          localized: true,
        },
        {
          name: 'title',
          type: 'textarea',
          localized: true,
          defaultValue: 'Fakulta elektrotechniky a informatiky\nTechnickej univerzity v Košiciach',
        },
      ],
    },
    // Social Links
    {
      name: 'socialLinks',
      type: 'array',
      label: { en: 'Social Links', sk: 'Sociálne siete' },
      fields: [
        {
          name: 'platform',
          type: 'select',
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'RSS', value: 'rss' },
            { label: 'X (Twitter)', value: 'twitter' },
          ],
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
        },
      ],
      maxRows: 10,
    },
    // Footer columns — a mixed flow of link columns and text columns.
    // Layout is adaptive: admins don't pick widths. The rendered grid wraps
    // columns based on available space and each viewport's breakpoint.
    //
    // A "text" column can contain multiple SECTIONS (stacked rows), and each
    // section can contain 1–N CELLS displayed side by side. This is how the
    // TUKE-style right-hand block is built: three sections where the middle
    // one has two cells (CENTRAL OFFICE + RECTOR'S OFFICE).
    {
      name: 'columns',
      type: 'array',
      label: { en: 'Footer Columns', sk: 'Stĺpce päty' },
      admin: {
        description: {
          en: 'Mix link columns with text columns. Link columns show a title + list of links. Text columns contain sections (rows), each with one or more cells of rich text — used for ADDRESS / CONTACT / BILLING blocks. The browser lays them out adaptively; you don\'t choose widths.',
          sk: 'Skombinujte stĺpce odkazov so stĺpcami textu. Stĺpec odkazov má nadpis + zoznam odkazov. Textový stĺpec obsahuje sekcie (riadky), každá s jednou alebo viacerými bunkami s formátovaným textom — napr. bloky ADRESA / KONTAKT / FAKTURÁCIA. Šírky sa prispôsobujú automaticky.',
        },
      },
      fields: [
        {
          name: 'type',
          type: 'select',
          options: [
            { label: { en: 'Link column', sk: 'Stĺpec odkazov' }, value: 'links' },
            { label: { en: 'Text column', sk: 'Textový stĺpec' }, value: 'text' },
          ],
          defaultValue: 'links',
          required: true,
        },
        {
          name: 'title',
          type: 'text',
          localized: true,
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'links',
            description: {
              en: 'Heading shown above the list of links (e.g. "UNIVERSITY").',
              sk: 'Nadpis zobrazený nad zoznamom odkazov (napr. „UNIVERZITA").',
            },
          },
        },
        {
          name: 'links',
          type: 'array',
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'links',
          },
          fields: [link({ appearances: false, defaultType: 'custom' })],
        },
        {
          name: 'sections',
          type: 'array',
          label: { en: 'Sections', sk: 'Sekcie' },
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'text',
            description: {
              en: 'Each section is a row inside this text column. A section with two cells is rendered side by side (e.g. CENTRAL OFFICE + RECTOR\'S OFFICE).',
              sk: 'Každá sekcia je jeden riadok v textovom stĺpci. Sekcia s dvoma bunkami sa vykreslí vedľa seba (napr. CENTRÁLA + REKTORÁT).',
            },
            initCollapsed: true,
          },
          fields: [
            {
              name: 'cells',
              type: 'array',
              minRows: 1,
              maxRows: 3,
              admin: {
                description: {
                  en: 'Add 1–3 cells. One cell fills the section; two or three share its width evenly.',
                  sk: 'Pridajte 1–3 bunky. Jedna bunka vyplní sekciu; dve alebo tri sa o šírku rovnomerne rozdelia.',
                },
              },
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  localized: true,
                  label: { en: 'Cell title', sk: 'Nadpis bunky' },
                  admin: {
                    description: {
                      en: 'Optional label (e.g. "ADDRESS").',
                      sk: 'Voliteľný nadpis (napr. „ADRESA").',
                    },
                  },
                },
                {
                  name: 'content',
                  type: 'richText',
                  localized: true,
                  editor: createBlockEditor({ headings: [], noInlineBlocks: true }),
                  admin: {
                    description: {
                      en: 'Rich text — use links for phone (tel:+421...), email (mailto:...), or internal pages.',
                      sk: 'Formátovaný text — odkazy môžete použiť pre telefón (tel:+421...), email (mailto:...) alebo interné stránky.',
                    },
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    // Bottom Section
    {
      type: 'group',
      name: 'bottom',
      label: { en: 'Bottom Section', sk: 'Spodná sekcia' },
      fields: [
        {
          name: 'copyright',
          type: 'text',
          localized: true,
          defaultValue: '© 2025 Technická univerzita v Košiciach, všetky práva sú vyhradené.',
        },
        {
          name: 'links',
          type: 'array',
          label: { en: 'Bottom Links', sk: 'Spodné odkazy' },
          fields: [link({ appearances: false, defaultType: 'custom' })],
          maxRows: 5,
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
