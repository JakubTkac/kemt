import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { generateMeta } from '@/utilities/generateMeta'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { SideNav } from '@/components/SideNav'
import { type Locale, locales, defaultLocale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { resolveNavigationContext } from '@/utilities/resolveNavigation'
import type { MainNavigation } from '@/payload-types'
import type { NavItem } from '@/utilities/resolveNavUrl'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const params: { locale: string; slug: string }[] = []

  for (const locale of locales) {
    const pages = await payload.find({
      collection: 'pages',
      draft: false,
      limit: 1000,
      locale,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
        pageType: true,
      },
    })

    for (const doc of pages.docs) {
      if (doc.slug && doc.slug !== 'home' && (!doc.pageType || doc.pageType === 'default')) {
        params.push({ locale, slug: doc.slug })
      }
    }
  }

  return params
}

type Args = {
  params: Promise<{
    slug?: string
    locale?: Locale
  }>
}

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = 'home', locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const url = '/' + decodedSlug

  const page = await queryPageBySlug({
    slug: decodedSlug,
    locale,
  })

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { layout } = page

  // Resolve navigation context for breadcrumbs / side nav
  let navContext: ReturnType<typeof resolveNavigationContext> = null
  if (page.showBreadcrumbs || page.showSideNav) {
    const navigationData = (await getCachedGlobal(
      'main-navigation',
      1,
      locale,
    )()) as MainNavigation
    const items = (navigationData?.items as NavItem[]) || []
    navContext = resolveNavigationContext(items, page.id)
  }

  const showBreadcrumbs = page.showBreadcrumbs && navContext?.breadcrumbs
  const showSideNav = page.showSideNav && navContext

  return (
    <article>
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      {showSideNav ? (
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 lg:gap-12">
            <aside className="lg:sticky lg:top-[calc(var(--header-height)+2rem)] lg:self-start py-6">
              <SideNav
                parent={navContext!.parent}
                siblings={navContext!.siblings}
                current={navContext!.current}
                locale={locale}
              />
            </aside>
            <div className="min-w-0 [&_.container]:max-w-full [&_.container]:px-0">
              {showBreadcrumbs && <Breadcrumbs items={navContext!.breadcrumbs} locale={locale} />}
              <RenderBlocks blocks={layout} locale={locale} />
            </div>
          </div>
        </div>
      ) : (
        <>
          {showBreadcrumbs && (
            <div className="container mx-auto px-4">
              <Breadcrumbs items={navContext!.breadcrumbs} locale={locale} />
            </div>
          )}
          <RenderBlocks blocks={layout} locale={locale} />
        </>
      )}
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = 'home', locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const page = await queryPageBySlug({
    slug: decodedSlug,
    locale,
  })

  const meta = await generateMeta({ doc: page })

  if (page?.id) {
    const alternateSlugs = await getAlternateSlugs(page.id)
    const serverUrl = getServerSideURL()
    const languages: Record<string, string> = {}

    for (const [loc, locSlug] of Object.entries(alternateSlugs)) {
      if (locSlug) {
        const path = locSlug === 'home' ? `/${loc}` : `/${loc}/${locSlug}`
        languages[loc] = `${serverUrl}${path}`
      }
    }

    if (Object.keys(languages).length > 0) {
      meta.alternates = { languages }
    }
  }

  return meta
}

const queryPageBySlug = cache(async ({ slug, locale }: { slug: string; locale?: Locale }) => {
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
      and: [
        {
          slug: {
            equals: slug,
          },
        },
        {
          or: [
            { pageType: { equals: 'default' } },
            { pageType: { exists: false } },
          ],
        },
      ],
    },
  })

  return result.docs?.[0] || null
})

const getAlternateSlugs = cache(async (pageId: number): Promise<Record<string, string>> => {
  const payload = await getPayload({ config: configPromise })
  const alternates: Record<string, string> = {}

  for (const loc of locales) {
    const doc = await payload.findByID({
      collection: 'pages',
      id: pageId,
      locale: loc,
      select: { slug: true },
    })
    if (doc?.slug) {
      alternates[loc] = doc.slug
    }
  }

  return alternates
})
