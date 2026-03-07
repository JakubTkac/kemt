import React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import type { ContactListingBlock, ContactTranslation } from '@/payload-types'
import { ContactListingClient } from './Component.client'
import type { Locale } from '@/i18n/config'
import { getCachedGlobal } from '@/utilities/getGlobals'

type Props = ContactListingBlock & { locale?: Locale }

export const ContactListingBlockComponent: React.FC<Props> = async (props) => {
  const { heading, searchPlaceholder, uncategorizedLabel, locale } = props

  const payload = await getPayload({ config: configPromise })
  const t = (await getCachedGlobal('contact-translations', 0, locale)()) as ContactTranslation

  const [contactsResult, categoriesResult] = await Promise.all([
    payload.find({
      collection: 'contacts',
      limit: 0,
      pagination: false,
      depth: 2,
      sort: 'lastName',
      locale: locale || undefined,
    }),
    payload.find({
      collection: 'contact-categories',
      limit: 0,
      pagination: false,
      sort: 'title',
      locale: locale || undefined,
    }),
  ])

  if (!contactsResult.docs || contactsResult.docs.length === 0) return null

  return (
    <ContactListingClient
      heading={heading}
      searchPlaceholder={searchPlaceholder ?? undefined}
      uncategorizedLabel={uncategorizedLabel ?? undefined}
      noResultsLabel={t.noResults ?? undefined}
      phoneLabel={t.phoneNumberLabel || 'Telefónne číslo'}
      emailLabel={t.emailLabel || 'E-mail'}
      contacts={contactsResult.docs}
      categories={categoriesResult.docs}
    />
  )
}
