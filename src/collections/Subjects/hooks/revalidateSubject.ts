import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { Subject } from '@/payload-types'
import { locales } from '@/i18n/config'

async function revalidateAllLocaleSlugs(
  payload: Parameters<CollectionAfterChangeHook>[0]['req']['payload'],
  subjectId: number,
) {
  for (const locale of locales) {
    try {
      const localeDoc = await payload.findByID({
        collection: 'subjects',
        id: subjectId,
        locale,
        select: { slug: true },
      })
      if (localeDoc?.slug) {
        revalidatePath(`/${locale}/archive/predmety/${localeDoc.slug}`)
      }
    } catch {
      // locale version may not exist
    }
  }
  for (const locale of locales) {
    revalidatePath(`/${locale}/archive/predmety`)
  }
}

export const revalidateSubject: CollectionAfterChangeHook<Subject> = async ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating subject: ${doc.slug}`)
    await revalidateAllLocaleSlugs(payload, doc.id)
    revalidateTag('subjects-sitemap')
  }
  return doc
}

export const revalidateSubjectDelete: CollectionAfterDeleteHook<Subject> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    if (doc.slug) {
      for (const locale of locales) {
        revalidatePath(`/${locale}/archive/predmety/${doc.slug}`)
        revalidatePath(`/${locale}/archive/predmety`)
      }
    }
    revalidateTag('subjects-sitemap')
  }
  return doc
}
