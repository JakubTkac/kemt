import type { Metadata } from 'next'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { generateMeta } from '@/utilities/generateMeta'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { ContactListingBlockComponent } from '@/blocks/ContactListing/Component'
import { type Locale, defaultLocale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { ContactTranslation } from '@/payload-types'

type Args = {
  params: Promise<{
    locale?: Locale
  }>
}

export default async function ContactsIndexPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { locale = defaultLocale } = await paramsPromise

  const [page, t] = await Promise.all([
    queryContactIndexPage({ locale }),
    getCachedGlobal('contact-translations', 0, locale)() as Promise<ContactTranslation>,
  ])

  if (page) {
    return (
      <article>
        {draft && <LivePreviewListener />}
        <RenderBlocks blocks={page.layout} locale={locale} />
      </article>
    )
  }

  return (
    <article>
      {draft && <LivePreviewListener />}
      <div className="my-16">
        <ContactListingBlockComponent
          heading={t.listingHeading || 'Kontakty'}
          searchPlaceholder={t.searchPlaceholder || 'Hľadať kontakt...'}
          uncategorizedLabel={t.uncategorizedLabel || 'Nezaradené'}
          blockType="contactListing"
          blockName={null}
          locale={locale}
        />
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { locale = defaultLocale } = await paramsPromise
  const [page, t] = await Promise.all([
    queryContactIndexPage({ locale }),
    getCachedGlobal('contact-translations', 0, locale)() as Promise<ContactTranslation>,
  ])
  const serverUrl = getServerSideURL()

  const meta = page ? await generateMeta({ doc: page }) : {
    title: t.listingHeading || 'Kontakty',
  }

  meta.alternates = {
    ...meta.alternates,
    languages: {
      sk: `${serverUrl}/sk/archive/kontakty`,
      en: `${serverUrl}/en/archive/contacts`,
    },
  }

  return meta
}

const queryContactIndexPage = cache(async ({ locale }: { locale?: Locale }) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    draft,
    limit: 1,
    locale: locale || defaultLocale,
    pagination: false,
    overrideAccess: draft,
    where: {
      pageType: {
        equals: 'contactIndex',
      },
    },
  })

  return result.docs?.[0] || null
})
