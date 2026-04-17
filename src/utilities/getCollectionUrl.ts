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
