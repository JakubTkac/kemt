import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import type { Contact } from '@/payload-types'
import { locales } from '@/i18n/config'

function revalidateAllLocales(slug: string) {
  for (const locale of locales) {
    revalidatePath(`/${locale}/archive/kontakty/${slug}`)
    revalidatePath(`/${locale}/archive/kontakty`)
  }
}

export const revalidateContact: CollectionAfterChangeHook<Contact> = ({
  doc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    payload.logger.info(`Revalidating contact: ${doc.slug}`)
    if (doc.slug) {
      revalidateTag(`contacts_${doc.slug}`)
      revalidateAllLocales(doc.slug)
    }
    revalidateTag('contacts-sitemap')
  }
  return doc
}

export const revalidateContactDelete: CollectionAfterDeleteHook<Contact> = ({
  doc,
  req: { context },
}) => {
  if (!context.disableRevalidate) {
    if (doc.slug) {
      revalidateTag(`contacts_${doc.slug}`)
      revalidateAllLocales(doc.slug)
    }
    revalidateTag('contacts-sitemap')
  }

  return doc
}
