import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { Subject } from '@/payload-types'
import { locales } from '@/i18n/config'

const subjectsPaths: Record<string, string> = {
  sk: 'predmety',
  en: 'subjects',
}

function revalidateAllLocales(slug: string) {
  for (const locale of locales) {
    const segment = subjectsPaths[locale] || 'predmety'
    revalidatePath(`/${locale}/archive/${segment}/${slug}`)
    revalidatePath(`/${locale}/archive/${segment}`)
  }
}

export const revalidateSubject: CollectionAfterChangeHook<Subject> = ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating subject: ${doc.slug}`)
    if (doc.slug) revalidateAllLocales(doc.slug)
    revalidateTag('subjects-sitemap')
  }
  return doc
}

export const revalidateSubjectDelete: CollectionAfterDeleteHook<Subject> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    if (doc.slug) revalidateAllLocales(doc.slug)
    revalidateTag('subjects-sitemap')
  }
  return doc
}
