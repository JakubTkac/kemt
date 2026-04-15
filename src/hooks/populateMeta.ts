import type { CollectionBeforeChangeHook } from 'payload'
import { extractTextFromBlocks } from '@/utilities/extractTextFromBlocks'
import { extractTextFromLexical } from '@/utilities/extractTextFromLexical'

const MAX_DESCRIPTION_LENGTH = 150

/**
 * Auto-populates meta.title and meta.description on create/update
 * if they are not already set.
 *
 * Supports:
 * - Pages/Articles: title from `title`, description from `layout` blocks
 * - Contacts: title from `fullName`, description from `subtitle` or `layout` blocks
 * - Subjects: title from `name`/`abbreviation`/`code`, description from `learningOutcomes` or `layout` blocks
 */
export const populateMeta: CollectionBeforeChangeHook = ({ data, operation }) => {
  if (operation !== 'create' && operation !== 'update') return data

  const meta = data.meta || {}
  let changed = false

  // Auto-populate meta.title
  if (!meta.title) {
    let title = ''

    // Subject pattern
    if (data.code && data.name) {
      const abbr = data.abbreviation || ''
      const code = data.code || ''
      const suffix = [abbr, code ? `(${code})` : ''].filter(Boolean).join(' ')
      title = suffix ? `${data.name} - ${suffix}` : data.name
    }
    // Contact pattern — build from name parts since fullName field hook runs after collection hooks
    else if (data.firstName || data.lastName) {
      const fullName = [data.titlesBeforeName, data.firstName, data.lastName]
        .filter(Boolean)
        .join(' ') + (data.titlesAfterName ? `, ${data.titlesAfterName}` : '')
      title = `${fullName} | KPS`
    }
    // Page/Article pattern
    else if (data.title) {
      title = `${data.title} | KPS`
    }

    if (title) {
      meta.title = title
      changed = true
    }
  }

  // Auto-populate meta.description
  if (!meta.description) {
    let description = ''

    // Subject: learningOutcomes
    if (data.learningOutcomes && typeof data.learningOutcomes === 'string') {
      description = data.learningOutcomes.slice(0, MAX_DESCRIPTION_LENGTH)
    }
    // Contact: build from subtitle + category + contact info
    else if (data.firstName || data.lastName || data.fullName) {
      const parts: string[] = []
      if (data.subtitle && typeof data.subtitle === 'string') parts.push(data.subtitle)
      if (data.office && typeof data.office === 'string') parts.push(data.office)
      if (data.email && typeof data.email === 'string') parts.push(data.email)
      if (data.phone && typeof data.phone === 'string') parts.push(data.phone)
      if (parts.length > 0) description = parts.join(' | ').slice(0, MAX_DESCRIPTION_LENGTH)
    }

    // Events: extract from richText description field
    if (!description && data.description && typeof data.description === 'object' && 'root' in data.description) {
      description = extractTextFromLexical(data.description, MAX_DESCRIPTION_LENGTH)
    }

    // Fall through to layout blocks if no description yet
    if (!description && data.layout && Array.isArray(data.layout)) {
      description = extractTextFromBlocks(data.layout, MAX_DESCRIPTION_LENGTH)
    }

    if (description) {
      meta.description = description
      changed = true
    }
  }

  if (changed) {
    return { ...data, meta }
  }

  return data
}
