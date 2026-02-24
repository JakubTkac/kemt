import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { generateMeta } from '@/utilities/generateMeta'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { type Locale, defaultLocale } from '@/i18n/config'

type Args = {
  params: Promise<{
    locale?: Locale
  }>
}

export default async function ArticlesIndexPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { locale = defaultLocale } = await paramsPromise

  const page = await queryArticleIndexPage({ locale })

  if (!page) {
    return <PayloadRedirects url="/archive/clanky" />
  }

  const { layout } = page

  return (
    <article>
      <PayloadRedirects disableNotFound url="/archive/clanky" />

      {draft && <LivePreviewListener />}

      <RenderBlocks blocks={layout} />
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { locale = defaultLocale } = await paramsPromise
  const page = await queryArticleIndexPage({ locale })

  return generateMeta({ doc: page })
}

const queryArticleIndexPage = cache(async ({ locale }: { locale?: Locale }) => {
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
        equals: 'articleIndex',
      },
    },
  })

  return result.docs?.[0] || null
})
