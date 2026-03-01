import React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import type { ContactListingBlock } from '@/payload-types'
import { ContactListingClient } from './Component.client'
import type { Locale } from '@/i18n/config'

type Props = ContactListingBlock & { locale?: Locale }

export const ContactListingBlockComponent: React.FC<Props> = async (props) => {
  const { heading, searchPlaceholder, uncategorizedLabel, locale } = props

  const payload = await getPayload({ config: configPromise })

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
      contacts={contactsResult.docs}
      categories={categoriesResult.docs}
    />
  )
}
