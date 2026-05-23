import type { CollectionConfig } from 'payload'
import { slugField, type TextField } from 'payload'
import { ensureUniqueSlug } from '../../hooks/ensureUniqueSlug'
import { populateMeta } from '../../hooks/populateMeta'
import { revalidateSubject, revalidateSubjectDelete } from './hooks/revalidateSubject'
import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'
import { subjectBlocks } from '../../fields/contentBlocks'
import { payloadSlugify } from '../../utilities/toSlug'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Subjects: CollectionConfig = {
  slug: 'subjects',
  labels: {
    singular: { en: 'Subject', sk: 'Predmet' },
    plural: { en: 'Subjects', sk: 'Predmety' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  forceSelect: {
    displayTitle: true,
    name: true,
    slug: true,
  },
  admin: {
    useAsTitle: 'displayTitle',
    defaultColumns: ['code', 'name', 'semester', 'credits', 'subjectType'],
    listSearchableFields: ['code', 'name', 'abbreviation', 'displayTitle'],
    enableListViewSelectAPI: true,
    group: { en: 'Subjects', sk: 'Predmety' },
    components: {
      beforeListTable: ['src/collections/Subjects/ScrapeButton'],
    },
  },
  fields: [
    {
      name: 'displayTitle',
      type: 'text',
      admin: { hidden: true },
      hooks: {
        beforeChange: [
          ({ siblingData }) => {
            const name = siblingData.name || ''
            const abbr = siblingData.abbreviation || ''
            const code = siblingData.code || ''
            if (!name) return ''
            const suffix = [abbr, code ? `(${code})` : ''].filter(Boolean).join(' ')
            return suffix ? `${name} - ${suffix}` : name
          },
        ],
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Basic Info', sk: 'Základné údaje' },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'code',
                  type: 'text',
                  required: true,
                  unique: true,
                  label: { en: 'Code', sk: 'Kód' },
                  admin: { width: '25%' },
                },
                {
                  name: 'abbreviation',
                  type: 'text',
                  label: { en: 'Abbreviation', sk: 'Skratka' },
                  admin: { width: '25%' },
                },
                {
                  name: 'credits',
                  type: 'number',
                  label: { en: 'Credits', sk: 'Kredity' },
                  admin: { width: '25%' },
                },
                {
                  name: 'semester',
                  type: 'select',
                  label: { en: 'Semester', sk: 'Semester' },
                  options: [
                    { label: { en: 'Winter (ZS)', sk: 'Zimný (ZS)' }, value: 'ZS' },
                    { label: { en: 'Summer (LS)', sk: 'Letný (LS)' }, value: 'LS' },
                    { label: { en: 'Both (ZS+LS)', sk: 'Oba (ZS+LS)' }, value: 'ZS_LS' },
                  ],
                  admin: { width: '25%' },
                },
              ],
            },
            {
              name: 'name',
              type: 'text',
              required: true,
              localized: true,
              label: { en: 'Name', sk: 'Názov' },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'completionType',
                  type: 'relationship',
                  relationTo: 'completion-types',
                  label: { en: 'Completion Type', sk: 'Typ ukončenia' },
                  admin: { width: '33%' },
                },
                {
                  name: 'subjectType',
                  type: 'relationship',
                  relationTo: 'subject-types',
                  label: { en: 'Subject Type', sk: 'Typ predmetu' },
                  admin: { width: '33%' },
                },
                {
                  name: 'obligationType',
                  type: 'relationship',
                  relationTo: 'obligation-types',
                  label: { en: 'Obligation Type', sk: 'Typ povinnosti' },
                  admin: { width: '33%' },
                },
              ],
            },
            {
              name: 'profileSubjectType',
              type: 'select',
              label: { en: 'Profile Subject Type', sk: 'Druh profilového predmetu' },
              options: [
                {
                  label: { en: 'Profile Subject (PP)', sk: 'Profilový predmet (PP)' },
                  value: 'PP',
                },
                {
                  label: {
                    en: 'Further Profile Subject (DPP)',
                    sk: 'Ďalší profilový predmet (DPP)',
                  },
                  value: 'DPP',
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'degreeLevel',
                  type: 'select',
                  label: { en: 'Degree Level', sk: 'Stupeň štúdia' },
                  admin: { width: '50%' },
                  options: [
                    { label: { en: '1st (Bachelor)', sk: '1. (Bakalársky)' }, value: '1' },
                    { label: { en: '2nd (Master/Engineer)', sk: '2. (Inžiniersky)' }, value: '2' },
                    { label: { en: '3rd (Doctoral)', sk: '3. (Doktorandský)' }, value: '3' },
                  ],
                },
                {
                  name: 'recommendedYear',
                  type: 'select',
                  label: { en: 'Recommended Year', sk: 'Odporúčaný ročník' },
                  admin: { width: '50%' },
                  options: [
                    { label: { en: '1st year', sk: '1. ročník' }, value: '1' },
                    { label: { en: '2nd year', sk: '2. ročník' }, value: '2' },
                    { label: { en: '3rd year', sk: '3. ročník' }, value: '3' },
                    { label: { en: '4th year', sk: '4. ročník' }, value: '4' },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Teaching', sk: 'Výučba' },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'teachingForm',
                  type: 'text',
                  localized: true,
                  label: { en: 'Teaching Form', sk: 'Forma výučby' },
                  admin: { width: '50%' },
                },
                {
                  name: 'studyMethod',
                  type: 'text',
                  localized: true,
                  label: { en: 'Study Method', sk: 'Metóda štúdia' },
                  admin: { width: '50%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'weeklyHours',
                  type: 'text',
                  label: { en: 'Weekly Hours (daily form)', sk: 'Hodiny za týždeň (denná forma)' },
                  admin: { width: '50%' },
                },
                {
                  name: 'semesterHours',
                  type: 'text',
                  label: {
                    en: 'Semester Hours (external form)',
                    sk: 'Hodiny za semester (externá forma)',
                  },
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'language',
              type: 'text',
              localized: true,
              label: { en: 'Language', sk: 'Jazyk' },
            },
            {
              name: 'teachers',
              type: 'relationship',
              relationTo: 'contacts',
              hasMany: true,
              label: { en: 'Teachers', sk: 'Vyučujúci' },
              admin: {
                description: {
                  en: 'Linked contacts from the Contacts collection',
                  sk: 'Prepojené kontakty z kolekcie Kontakty',
                },
              },
            },
            {
              name: 'teacherNames',
              type: 'textarea',
              label: { en: 'Teacher Names', sk: 'Mená vyučujúcich' },
              admin: {
                description: {
                  en: 'One teacher per line. Format: titles firstName lastName, afterTitles (auto-populated by scraper)',
                  sk: 'Jeden vyučujúci na riadok. Formát: tituly meno priezvisko, tituly za (automaticky vyplnené scrapperom)',
                },
              },
            },
            {
              name: 'studyPrograms',
              type: 'relationship',
              relationTo: 'study-programs',
              hasMany: true,
              label: { en: 'Study Programs', sk: 'Študijné programy' },
            },
          ],
        },
        {
          label: { en: 'Content', sk: 'Obsah' },
          fields: [
            {
              name: 'learningOutcomes',
              type: 'textarea',
              localized: true,
              label: { en: 'Learning Outcomes', sk: 'Výsledky vzdelávania' },
            },
            {
              name: 'courseOutline',
              type: 'textarea',
              localized: true,
              label: { en: 'Course Outline', sk: 'Stručná osnova predmetu' },
            },
            {
              name: 'prerequisites',
              type: 'text',
              localized: true,
              label: { en: 'Prerequisites', sk: 'Podmieňujúce predmety' },
            },
            {
              name: 'completionConditions',
              type: 'textarea',
              localized: true,
              label: { en: 'Completion Conditions', sk: 'Podmienky na absolvovanie' },
            },
            {
              name: 'recommendedLiterature',
              type: 'textarea',
              label: { en: 'Recommended Literature', sk: 'Odporúčaná literatúra' },
            },
            {
              name: 'notes',
              type: 'textarea',
              localized: true,
              label: { en: 'Notes', sk: 'Poznámky' },
            },
          ],
        },
        {
          label: { en: 'Grades', sk: 'Hodnotenie' },
          fields: [
            {
              name: 'totalGradedStudents',
              type: 'number',
              label: { en: 'Total Graded Students', sk: 'Celkový počet hodnotených študentov' },
            },
            {
              name: 'gradeDistribution',
              type: 'group',
              label: { en: 'Grade Distribution', sk: 'Rozdelenie hodnotení' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'A', type: 'text', label: 'A', admin: { width: '16%' } },
                    { name: 'B', type: 'text', label: 'B', admin: { width: '16%' } },
                    { name: 'C', type: 'text', label: 'C', admin: { width: '16%' } },
                    { name: 'D', type: 'text', label: 'D', admin: { width: '16%' } },
                    { name: 'E', type: 'text', label: 'E', admin: { width: '16%' } },
                    { name: 'FX', type: 'text', label: 'FX', admin: { width: '16%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Extra Content', sk: 'Doplnkový obsah' },
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: subjectBlocks,
              label: { en: 'Content', sk: 'Obsah' },
              admin: {
                initCollapsed: true,
                description: {
                  en: 'Additional block content displayed on the subject detail page.',
                  sk: 'Doplnkový blokový obsah zobrazený na stránke detailu predmetu.',
                },
              },
            },
          ],
        },
        {
          name: 'meta',
          label: { en: 'SEO', sk: 'SEO' },
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({ hasGenerateFn: true }),
            MetaImageField({ relationTo: 'media' }),
            MetaDescriptionField({ hasGenerateFn: true }),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'maisId',
      type: 'text',
      label: 'MAIS ID',
      admin: {
        position: 'sidebar',
        description: {
          en: 'MAIS predmetId for scraping',
          sk: 'MAIS predmetId pre scraping',
        },
      },
    },
    {
      name: 'lastScrapedAt',
      type: 'date',
      label: { en: 'Last Scraped', sk: 'Posledný scraping' },
      admin: {
        position: 'sidebar',
        readOnly: true,
        date: { pickerAppearance: 'dayAndTime' },
      },
    },
    {
      name: 'lastModifiedMais',
      type: 'text',
      label: { en: 'Last Modified in MAIS', sk: 'Posledná zmena v MAISe' },
      admin: { position: 'sidebar', readOnly: true },
    },
    {
      name: 'locked',
      type: 'checkbox',
      label: { en: 'Locked', sk: 'Zamknuté' },
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: {
          en: 'Protects this subject from automated changes (scraping, auto-assignment)',
          sk: 'Chráni tento predmet pred automatizovanými zmenami (scraping, auto-priradenie)',
        },
      },
    },
    slugField({
      localized: true,
      useAsSlug: 'name',
      slugify: payloadSlugify,
      overrides: (field) => {
        const slugTextField = field.fields[1] as TextField
        slugTextField.unique = false
        const existing = slugTextField.hooks?.beforeChange || []
        slugTextField.hooks = {
          ...slugTextField.hooks,
          beforeChange: [...existing, ensureUniqueSlug('subjects')],
        }
        return field
      },
    }),
  ],
  hooks: {
    beforeChange: [populateMeta],
    afterChange: [revalidateSubject],
    afterDelete: [revalidateSubjectDelete],
  },
}
