import type { CollectionConfig, CollectionAfterChangeHook } from 'payload'
import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'
import type { FieldHook } from 'payload'
import { contactBlocks } from '../../fields/contentBlocks'
import { ensureUniqueSlug } from '../../hooks/ensureUniqueSlug'
import { populateMeta } from '../../hooks/populateMeta'
import { revalidateContact, revalidateContactDelete } from './hooks/revalidateContact'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

const TITLE_REGEX =
  /(prof\.|doc\.|Ing\.|Mgr\.|RNDr\.|PhD\.|CSc\.|DrSc\.|PaedDr\.|JUDr\.|MUDr\.|PhDr\.)\s*/gi

/**
 * After a contact is created or updated, scan subjects' teacherNames
 * for a match and auto-assign the subject to this contact (and vice versa).
 */
const autoAssignSubjects: CollectionAfterChangeHook = async ({ doc, req, operation: _operation }) => {
  const lastName = (doc.lastName || '').trim()
  if (!lastName) return doc

  try {
    // Find subjects where teacherNames contains this contact's last name
    const subjects = await req.payload.find({
      collection: 'subjects',
      where: { teacherNames: { contains: lastName } },
      limit: 0,
      pagination: false,
      locale: 'sk',
      depth: 0,
    })

    if (subjects.docs.length === 0) return doc

    const matchedSubjectIds: number[] = []

    for (const subject of subjects.docs) {
      const teacherNames = ((subject.teacherNames as string) || '').split('\n').filter(Boolean)

      for (const name of teacherNames) {
        const [mainPart] = name.split(',')
        const stripped = mainPart.replace(TITLE_REGEX, '').trim()
        const parts = stripped.split(/\s+/)
        const parsedLastName = parts[parts.length - 1]
        if (!parsedLastName || parsedLastName.toLowerCase() !== lastName.toLowerCase()) continue

        // Check first name if available for disambiguation
        if (parts.length >= 2 && doc.firstName) {
          const parsedFirstName = parts[parts.length - 2]
          if (parsedFirstName.toLowerCase() !== (doc.firstName as string).toLowerCase()) continue
        }

        matchedSubjectIds.push(subject.id)

        // Add this contact to the subject's teachers if not already there
        const existingTeacherIds = Array.isArray(subject.teachers)
          ? (subject.teachers as (number | { id: number })[]).map((t) =>
              typeof t === 'number' ? t : t.id,
            )
          : []

        if (!existingTeacherIds.includes(doc.id)) {
          await req.payload.update({
            collection: 'subjects',
            id: subject.id,
            data: { teachers: [...existingTeacherIds, doc.id] },
            depth: 0,
          })
        }
        break // One match per subject is enough
      }
    }

    // Update this contact's subjects list
    if (matchedSubjectIds.length > 0) {
      const existingSubjectIds = Array.isArray(doc.subjects)
        ? (doc.subjects as (number | { id: number })[]).map((s) =>
            typeof s === 'number' ? s : s.id,
          )
        : []
      const mergedIds = [...new Set([...existingSubjectIds, ...matchedSubjectIds])]

      if (mergedIds.length !== existingSubjectIds.length) {
        await req.payload.update({
          collection: 'contacts',
          id: doc.id,
          data: { subjects: mergedIds },
          depth: 0,
          context: { skipAutoAssign: true },
        })
      }
    }
  } catch {
    // Don't block the save if auto-assign fails
  }

  return doc
}

export const Contacts: CollectionConfig = {
  slug: 'contacts',
  labels: {
    singular: { en: 'Contact', sk: 'Kontakt' },
    plural: { en: 'Contacts', sk: 'Kontakty' },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  hooks: {
    beforeChange: [populateMeta, ensureUniqueSlug('contacts')],
    afterChange: [
      revalidateContact,
      (args) => {
        // Only auto-assign on create, not on every update
        if (args.operation !== 'create') return args.doc
        // Skip if locked or triggered by autoAssignSubjects itself
        if (args.doc.locked || args.req.context?.skipAutoAssign) return args.doc
        // Run in background — don't block the save response
        autoAssignSubjects(args).catch(() => {})
        return args.doc
      },
    ],
    afterDelete: [revalidateContactDelete],
  },
  forceSelect: {
    fullName: true,
    slug: true,
  },
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['lastName', 'firstName', 'category', 'email'],
    listSearchableFields: ['fullName', 'email', 'phone', 'office'],
    enableListViewSelectAPI: true,
    group: { en: 'Contacts', sk: 'Kontakty' },
    components: {
      beforeListTable: [
        'src/collections/Contacts/ScrapeContactsButton',
        'src/collections/Contacts/AssignSubjectsButton',
      ],
    },
  },
  fields: [
    {
      name: 'fullName',
      type: 'text',
      admin: {
        hidden: true,
      },
      hooks: {
        beforeChange: [
          ({ siblingData }) => {
            let name = [siblingData.titlesBeforeName, siblingData.firstName, siblingData.lastName]
              .filter(Boolean)
              .join(' ')
            if (siblingData.titlesAfterName) name += `, ${siblingData.titlesAfterName}`
            return name || ''
          },
        ],
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: { en: 'Identity', sk: 'Identita' },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'titlesBeforeName',
                  type: 'text',
                  label: { en: 'Titles Before Name', sk: 'Tituly pred menom' },
                  admin: { width: '25%', placeholder: 'prof. Ing.' },
                },
                {
                  name: 'firstName',
                  type: 'text',
                  required: true,
                  label: { en: 'First Name', sk: 'Meno' },
                  admin: { width: '25%' },
                },
                {
                  name: 'lastName',
                  type: 'text',
                  required: true,
                  label: { en: 'Last Name', sk: 'Priezvisko' },
                  admin: { width: '25%' },
                },
                {
                  name: 'titlesAfterName',
                  type: 'text',
                  label: { en: 'Titles After Name', sk: 'Tituly za menom' },
                  admin: { width: '25%', placeholder: 'PhD.' },
                },
              ],
            },
            {
              name: 'subtitle',
              type: 'text',
              localized: true,
              label: { en: 'Subtitle / Role', sk: 'Podtitul / Rola' },
            },
            {
              name: 'photo',
              type: 'upload',
              relationTo: 'media',
              label: { en: 'Photo', sk: 'Fotografia' },
            },
          ],
        },
        {
          label: { en: 'Contact Info', sk: 'Kontaktné informácie' },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'email',
                  type: 'email',
                  label: { en: 'Email', sk: 'E-mail' },
                  admin: { width: '50%' },
                },
                {
                  name: 'phone',
                  type: 'text',
                  label: { en: 'Phone', sk: 'Telefón' },
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'office',
              type: 'text',
              label: { en: 'Office', sk: 'Kancelária' },
            },
          ],
        },
        {
          label: { en: 'Academic IDs', sk: 'Akademické identifikátory' },
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'orcid',
                  type: 'text',
                  label: 'ORCID',
                  admin: { width: '50%', placeholder: '0000-0000-0000-0000' },
                },
                {
                  name: 'publons',
                  type: 'text',
                  label: 'Publons / WoS Researcher ID',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'wos',
                  type: 'text',
                  label: 'Web of Science ID',
                  admin: { width: '50%' },
                },
                {
                  name: 'scopus',
                  type: 'text',
                  label: 'Scopus Author ID',
                  admin: { width: '50%' },
                },
              ],
            },
          ],
        },
        {
          label: { en: 'Content', sk: 'Obsah' },
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: contactBlocks,
              admin: {
                initCollapsed: true,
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
            MetaImageField({
              relationTo: 'media',
              overrides: {
                admin: {
                  description: {
                    en: 'By default, the contact photo is used. Only upload if you want a different image for SEO.',
                    sk: 'Štandardne sa použije fotografia kontaktu. Nahrajte len ak chcete iný obrázok pre SEO.',
                  },
                },
              },
            }),
            MetaDescriptionField({}),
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
      name: 'category',
      type: 'relationship',
      relationTo: 'contact-categories',
      hasMany: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'subjects',
      type: 'relationship',
      relationTo: 'subjects',
      hasMany: true,
      label: { en: 'Subjects', sk: 'Predmety' },
      admin: {
        position: 'sidebar',
        description: {
          en: 'Subjects taught by this contact (auto-populated by scraper)',
          sk: 'Predmety vyučované týmto kontaktom (automaticky vyplnené scrapperom)',
        },
      },
    },
    {
      name: 'maisId',
      type: 'text',
      label: 'MAIS ID',
      admin: {
        position: 'sidebar',
        description: {
          en: 'MAIS employee ID (e.g. 156327)',
          sk: 'MAIS ID zamestnanca (napr. 156327)',
        },
      },
    },
    {
      name: 'displaySubjects',
      type: 'checkbox',
      label: { en: 'Display Subjects', sk: 'Zobraziť predmety' },
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: {
          en: 'Show assigned subjects on contact page',
          sk: 'Zobraziť priradené predmety na stránke kontaktu',
        },
      },
    },
    {
      name: 'displaySchedule',
      type: 'checkbox',
      label: { en: 'Display Schedule', sk: 'Zobraziť rozvrh' },
      defaultValue: false,
      admin: {
        position: 'sidebar',
        condition: (data) => Boolean(data?.maisId),
        description: {
          en: 'Show MAIS schedule on contact page',
          sk: 'Zobraziť rozvrh z MAISu na stránke kontaktu',
        },
      },
    },
    {
      name: 'locked',
      type: 'checkbox',
      label: { en: 'Locked', sk: 'Zamknuté' },
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: {
          en: 'Protects this contact from automated changes (scraping, auto-assignment)',
          sk: 'Chráni tento kontakt pred automatizovanými zmenami (scraping, auto-priradenie)',
        },
      },
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: {
          en: 'Auto-generated from name. Leave empty to auto-generate.',
          sk: 'Automaticky vygenerované z mena. Nechajte prázdne pre automatické generovanie.',
        },
      },
      hooks: {
        beforeChange: [
          (({ data, value }) => {
            if (value) return value
            if (!data?.firstName && !data?.lastName) return value
            return [data.firstName, data.lastName]
              .filter(Boolean)
              .join(' ')
              .toLowerCase()
              .normalize('NFD')
              .replace(/[\u0300-\u036f]/g, '')
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/^-|-$/g, '')
          }) as FieldHook,
        ],
      },
    },
  ],
}
