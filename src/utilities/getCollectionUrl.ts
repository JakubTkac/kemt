import type { CollectionSlug } from 'payload'

export const collectionRoutes: Partial<Record<CollectionSlug, string>> = {
  pages: '',
  articles: '/archive/clanky',
  contacts: '/archive/kontakty',
  subjects: '/archive/predmety',
  events: '/archive/udalosti',
}

export type LinkableCollection = keyof typeof collectionRoutes

export const getCollectionUrl = (relationTo: string, slug: string): string => {
  const prefix = collectionRoutes[relationTo as CollectionSlug] ?? ''
  return `${prefix}/${slug}`
}

export const archiveListingPaths: Record<string, Record<string, string>> = {
  articles: { sk: '/archive/clanky', en: '/archive/articles' },
  contacts: { sk: '/archive/kontakty', en: '/archive/contacts' },
  subjects: { sk: '/archive/predmety', en: '/archive/subjects' },
  events: { sk: '/archive/udalosti', en: '/archive/events' },
}

export const getArchiveListingUrl = (key: string, locale: string = 'sk'): string => {
  return archiveListingPaths[key]?.[locale] ?? archiveListingPaths[key]?.sk ?? '/'
}

export const archiveSelectOptions = [
  { label: { en: 'Articles', sk: 'Články' }, value: 'articles' },
  { label: { en: 'Contacts', sk: 'Kontakty' }, value: 'contacts' },
  { label: { en: 'Subjects', sk: 'Predmety' }, value: 'subjects' },
  { label: { en: 'Events', sk: 'Udalosti' }, value: 'events' },
]
