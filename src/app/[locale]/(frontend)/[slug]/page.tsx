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
import { TableOfContents } from '@/components/TableOfContents'
import { ChildPages } from '@/components/ChildPages'
import { type Locale, locales, defaultLocale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { resolveNavigationContext } from '@/utilities/resolveNavigation'
import type { MainNavigation, FindMore, UiTranslation } from '@/payload-types'
import { FindMoreComponent } from '@/globals/FindMore/Component'
import type { NavItem } from '@/utilities/resolveNavUrl'
import { cn } from '@/utilities/ui'
import { redirect } from 'next/navigation'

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
      if (
        doc.slug &&
        doc.slug !== 'home' &&
        (!doc.pageType || doc.pageType === 'default' || doc.pageType === 'home')
      ) {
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

  await redirectToAvailablePageLocale({ slug: decodedSlug, locale })

  const page = await queryPageBySlug({
    slug: decodedSlug,
    locale,
  })

  if (!page) {
    return <PayloadRedirects url={url} />
  }

  const { layout } = page

  let navContext: ReturnType<typeof resolveNavigationContext> = null
  if (page.showBreadcrumbs || page.showSideNav || page.showChildPages) {
    const navigationData = (await getCachedGlobal('main-navigation', 1, locale)()) as MainNavigation
    const items = (navigationData?.items as NavItem[]) || []
    navContext = resolveNavigationContext(items, page.id, locale)
  }

  let findMoreData: FindMore | null = null
  if (page.showFindMore) {
    findMoreData = (await getCachedGlobal('find-more', 1, locale)()) as FindMore
  }

  let tocAriaLabel: string | undefined
  if (page.showTableOfContents) {
    const ui = (await getCachedGlobal('ui-translations', 0, locale)()) as UiTranslation
    tocAriaLabel = ui?.tableOfContentsAriaLabel || undefined
  }

  const isHomePage = page.pageType === 'home'
  const showBreadcrumbs = page.showBreadcrumbs && navContext?.breadcrumbs
  const showSideNav = page.showSideNav && navContext
  const showTableOfContents = page.showTableOfContents
  const showChildPages =
    page.showChildPages && navContext?.children && navContext.children.length > 0
  const showFindMore = page.showFindMore && findMoreData
  const showTitle = !isHomePage
  const hasSidebar = showSideNav || showTableOfContents

  return (
    <>
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      {hasSidebar ? (
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-sp-lg lg:grid-cols-content-sidebar lg:gap-sidebar-content-gap">
            <aside className="w-full lg:mt-page-title-offset">
              <div className="flex w-full flex-col gap-sp py-sp-md lg:sticky lg:top-sidebar-sticky-top lg:py-0">
                {showSideNav && (
                  <SideNav
                    parent={navContext!.parent}
                    siblings={navContext!.siblings}
                    current={navContext!.current}
                    locale={locale}
                  />
                )}
                {showTableOfContents && (
                  <TableOfContents blocks={layout} ariaLabel={tocAriaLabel} />
                )}
              </div>
            </aside>
            <div className="min-w-0 [&_.container]:max-w-full [&_.container]:px-0">
              {showBreadcrumbs && (
                <Breadcrumbs
                  items={navContext!.breadcrumbs}
                  locale={locale}
                  className="mt-sp-lg"
                />
              )}
              {showTitle && (
                <div
                  className={cn(
                    'flex w-full flex-col gap-sp-lg border-b border-border pb-sp-xl',
                    showBreadcrumbs ? 'mt-sp-md' : 'mt-page-title-offset',
                  )}
                >
                  <h1 className="border-l-bw-thick border-primary pl-accent-indent text-block-4xl font-semibold md:text-page-title">
                    {page.title}
                  </h1>
                </div>
              )}
              <RenderBlocks blocks={layout} locale={locale} />
              {showChildPages && (
                <div className="my-16">
                  <ChildPages items={navContext!.children} locale={locale} />
                </div>
              )}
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
          {showTitle && (
            <div className="container mx-auto px-4">
              <div
                className={cn(
                  'flex w-full flex-col gap-sp-lg border-b border-border pb-sp-xl',
                  showBreadcrumbs ? 'mt-sp-md' : 'mt-section',
                )}
              >
                <h1 className="text-block-4xl font-semibold md:text-page-title">{page.title}</h1>
              </div>
            </div>
          )}
          <RenderBlocks blocks={layout} locale={locale} />
          {showChildPages && (
            <div className="container mx-auto my-16">
              <ChildPages items={navContext!.children} locale={locale} />
            </div>
          )}
        </>
      )}

      {showFindMore && <FindMoreComponent data={findMoreData!} />}
    </>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = 'home', locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const page = await queryPageBySlug({
    slug: decodedSlug,
    locale,
  })

  const pagePath = decodedSlug === 'home' ? `/${locale}` : `/${locale}/${decodedSlug}`
  const meta = await generateMeta({ doc: page, pathname: pagePath })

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
      meta.alternates = { ...meta.alternates, languages }
    }
  }

  return meta
}

const pageTypeFilter = {
  or: [
    { pageType: { equals: 'default' } },
    { pageType: { equals: 'home' } },
    { pageType: { exists: false } },
  ],
}

const redirectToAvailablePageLocale = cache(
  async ({ slug, locale }: { slug: string; locale: Locale }) => {
    const { isEnabled: draft } = await draftMode()
    const payload = await getPayload({ config: configPromise })

    const currentResult = await payload.find({
      collection: 'pages',
      draft,
      limit: 1,
      locale,
      fallbackLocale: false,
      pagination: false,
      overrideAccess: draft,
      select: { slug: true },
      where: {
        and: [{ slug: { equals: slug } }, pageTypeFilter],
      },
    })

    if (currentResult.docs?.[0]) return

    for (const otherLocale of locales) {
      if (otherLocale === locale) continue

      const otherResult = await payload.find({
        collection: 'pages',
        draft,
        limit: 1,
        locale: otherLocale,
        fallbackLocale: false,
        pagination: false,
        overrideAccess: draft,
        select: { slug: true },
        where: {
          and: [{ slug: { equals: slug } }, pageTypeFilter],
        },
      })

      const otherPage = otherResult.docs?.[0]
      if (!otherPage) continue

      const currentLocaleResult = await payload.find({
        collection: 'pages',
        draft,
        limit: 1,
        locale,
        fallbackLocale: false,
        pagination: false,
        overrideAccess: draft,
        select: { slug: true },
        where: {
          id: { equals: otherPage.id },
        },
      })
      const currentSlug = currentLocaleResult.docs?.[0]?.slug

      if (currentSlug) {
        redirect(currentSlug === 'home' ? `/${locale}` : `/${locale}/${currentSlug}`)
      }

      redirect(
        otherPage.slug === 'home'
          ? `/${otherLocale}?localeFallback=${locale}`
          : `/${otherLocale}/${otherPage.slug}?localeFallback=${locale}`,
      )
    }
  },
)

const queryPageBySlug = cache(async ({ slug, locale }: { slug: string; locale?: Locale }) => {
  const { isEnabled: draft } = await draftMode()
  const currentLocale = locale || defaultLocale

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'pages',
    depth: 3,
    draft,
    limit: 1,
    locale: currentLocale,
    fallbackLocale: defaultLocale,
    pagination: false,
    overrideAccess: draft,
    where: {
      and: [{ slug: { equals: slug } }, pageTypeFilter],
    },
  })

  if (result.docs?.[0]) return result.docs[0]

  if (currentLocale !== defaultLocale) {
    const fallbackResult = await payload.find({
      collection: 'pages',
      depth: 3,
      draft,
      limit: 1,
      locale: defaultLocale,
      fallbackLocale: false,
      pagination: false,
      overrideAccess: draft,
      where: {
        and: [{ slug: { equals: slug } }, pageTypeFilter],
      },
    })

    return fallbackResult.docs?.[0] || null
  }

  return null
})

const getAlternateSlugs = cache(async (pageId: number): Promise<Record<string, string>> => {
  const payload = await getPayload({ config: configPromise })
  const alternates: Record<string, string> = {}

  for (const loc of locales) {
    const doc = await payload.findByID({
      collection: 'pages',
      id: pageId,
      locale: loc,
      fallbackLocale: false,
      select: { slug: true },
    })
    if (doc?.slug) {
      alternates[loc] = doc.slug
    }
  }

  return alternates
})
