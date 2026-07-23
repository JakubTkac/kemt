import { BeforeSync, DocToSync } from '@payloadcms/plugin-search/types'
import { extractTextFromBlocks } from '@/utilities/extractTextFromBlocks'
import { extractTextFromLexical } from '@/utilities/extractTextFromLexical'

export const beforeSyncWithSearch: BeforeSync = async ({ originalDoc, searchDoc }) => {
  const relationTo = searchDoc.doc.relationTo
  const title = getSearchTitle(originalDoc, relationTo)
  const meta = getRecord(originalDoc.meta)
  const description = getSearchDescription(originalDoc, relationTo, meta)

  const modifiedDoc: DocToSync = {
    ...searchDoc,
    title,
    slug: getString(originalDoc.slug),
    email: relationTo === 'contacts' ? getString(originalDoc.email) || null : null,
    phone: relationTo === 'contacts' ? getString(originalDoc.phone) || null : null,
    abbreviation: relationTo === 'subjects' ? getString(originalDoc.abbreviation) || null : null,
    startDate: relationTo === 'events' ? getString(originalDoc.startDate) || null : null,
    endDate: relationTo === 'events' ? getString(originalDoc.endDate) || null : null,
    meta: {
      ...meta,
      title: getString(meta.title) || title,
      image: getRelationID(meta.image),
      description,
    },
  }

  return modifiedDoc
}

function getSearchTitle(doc: Record<string, unknown>, relationTo: string): string {
  if (relationTo === 'contacts') {
    return (
      getString(doc.fullName) ||
      [getString(doc.titlesBeforeName), getString(doc.firstName), getString(doc.lastName)]
        .filter(Boolean)
        .join(' ') + (getString(doc.titlesAfterName) ? `, ${getString(doc.titlesAfterName)}` : '')
    )
  }

  if (relationTo === 'subjects') {
    const code = getString(doc.code)
    const name = getString(doc.name)
    if (code && name) return `${code} - ${name}`
    return getString(doc.displayTitle) || name || code
  }

  return getString(doc.title) || getString(getRecord(doc.meta).title)
}

function getSearchDescription(
  doc: Record<string, unknown>,
  relationTo: string,
  meta: Record<string, unknown>,
): string {
  const metaDescription = getString(meta.description)
  if (metaDescription) return metaDescription

  if (relationTo === 'contacts') {
    return [
      getString(doc.subtitle),
      getString(doc.office),
      getString(doc.email),
      getString(doc.phone),
    ]
      .filter(Boolean)
      .join(' | ')
  }

  if (relationTo === 'subjects') {
    return (
      getString(doc.abbreviation) ||
      getString(doc.learningOutcomes) ||
      getString(doc.courseOutline) ||
      ''
    )
  }

  if (relationTo === 'events') {
    return extractTextFromLexical(doc.description, 200)
  }

  if (Array.isArray(doc.layout)) {
    return extractTextFromBlocks(doc.layout, 200)
  }

  return ''
}

function getRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}
}

function getString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function getRelationID(value: unknown): unknown {
  if (value && typeof value === 'object' && 'id' in value) {
    return (value as { id?: unknown }).id
  }

  return value
}
