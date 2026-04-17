import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { generateMeta } from '@/utilities/generateMeta'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { resolveTemplateMeta } from '@/utilities/resolveTemplateMeta'
import { type Locale, locales, defaultLocale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import type { Media, ArticleCategory, ArticleTranslation } from '@/payload-types'
import { Media as MediaComponent } from '@/components/Media'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import type { BreadcrumbItem } from '@/utilities/resolveNavigation'
import { redirect } from 'next/navigation'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { NewsletterSection } from '@/components/NewsletterSection'

const articlesPath: Record<string, string> = {
  sk: 'clanky',
  en: 'articles',
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const params: { locale: string; slug: string }[] = []

  for (const locale of locales) {
    const articles = await payload.find({
      collection: 'articles',
      draft: false,
      limit: 1000,
      locale,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
      },
    })

    for (const doc of articles.docs) {
      if (doc.slug) {
        params.push({ locale, slug: doc.slug })
      }
    }
  }

  return params
}

type Args = {
  params: Promise<{
    slug: string
    locale?: Locale
  }>
}

export default async function ArticleDetailPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug, locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const url = `/archive/clanky/${decodedSlug}`

  const [article, templatePage, t] = await Promise.all([
    queryArticleBySlug({ slug: decodedSlug, locale }),
    queryArticleDetailTemplate({ locale }),
    (await getCachedGlobal('article-translations', 0, locale))() as Promise<ArticleTranslation>,
  ])

  if (!article) {
    // Slug might be from another locale (e.g. user switched locale) — find and redirect
    const payload = await getPayload({ config: configPromise })
    for (const otherLocale of locales) {
      if (otherLocale === locale) continue
      const otherResult = await payload.find({
        collection: 'articles',
        limit: 1,
        locale: otherLocale,
        fallbackLocale: false,
        pagination: false,
        where: { slug: { equals: decodedSlug } },
      })
      if (otherResult.docs?.[0]) {
        // Found in another locale — check if current locale has its own translation
        const currentLocResult = await payload.find({
          collection: 'articles',
          limit: 1,
          locale,
          fallbackLocale: false,
          pagination: false,
          select: { slug: true },
          where: { id: { equals: otherResult.docs[0].id } },
        })
        const currentSlug = currentLocResult.docs?.[0]?.slug
        if (currentSlug) {
          // Has a real translation in current locale with different slug
          const pathSegment = articlesPath[locale] || 'clanky'
          redirect(`/${locale}/archive/${pathSegment}/${currentSlug}`)
        } else {
          // No translation in current locale — redirect to the locale that has it
          const pathSegment = articlesPath[otherLocale] || 'clanky'
          redirect(`/${otherLocale}/archive/${pathSegment}/${decodedSlug}?localeFallback=${locale}`)
        }
      }
    }
    return <PayloadRedirects url={url} />
  }

  // Use template page layout if it exists
  if (templatePage) {
    return (
      <article>
        <PayloadRedirects disableNotFound url={url} />
        {draft && <LivePreviewListener />}
        <RenderBlocks blocks={templatePage.layout} article={article} locale={locale} />
      </article>
    )
  }

  // Fallback rendering when no template page exists
  const heroImage = article.heroImage as Media | undefined
  const category = article.category as ArticleCategory | undefined
  const pathSegment = articlesPath[locale] || 'clanky'

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t.breadcrumb || 'Články', href: `/archive/${pathSegment}` },
    { label: article.title, href: null },
  ]

  const formattedDate = article.publishedAt
    ? new Date(article.publishedAt).toLocaleDateString(locale === 'sk' ? 'sk-SK' : 'en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : null

  return (
    <article>
      <PayloadRedirects disableNotFound url={url} />
      {draft && <LivePreviewListener />}

      <div className="container mx-auto px-4 my-16">
        <div className="pb-14">
          <Breadcrumbs items={breadcrumbs} locale={locale} />
        </div>

        {/* Hero image */}
        {heroImage?.url && (
          <div className="w-full mb-10 overflow-hidden">
            <MediaComponent
              resource={heroImage}
              imgClassName="w-full h-auto"
              priority
              size="100vw"
            />
          </div>
        )}

        {/* Category badge + date */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          {category?.title && (
            <span className="text-sm text-white bg-primary px-2 py-1">{category.title}</span>
          )}
          {formattedDate && (
            <time dateTime={article.publishedAt!} className="text-sm text-primary">
              {formattedDate}
            </time>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-10">{article.title}</h1>

        {/* Block content */}
        {article.layout && article.layout.length > 0 && (
          <RenderBlocks blocks={article.layout} article={article} locale={locale} />
        )}
      </div>

      {article.showNewsletterSection !== false && (
        <NewsletterSection
          scope="article-all"
          locale={locale}
          variant="card"
          categoryId={typeof category === 'object' ? category?.id : (category ?? undefined)}
          categoryName={category?.title || undefined}
        />
      )}
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug, locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)

  const [article, templatePage] = await Promise.all([
    queryArticleBySlug({ slug: decodedSlug, locale }),
    queryArticleDetailTemplate({ locale }),
  ])

  if (!article) {
    return generateMeta({ doc: null })
  }

  const serverUrl = getServerSideURL()
  const payload = await getPayload({ config: configPromise })
  const languages: Record<string, string> = {}
  for (const loc of locales) {
    if (loc === locale) {
      languages[loc] = `${serverUrl}/${loc}/archive/${articlesPath[loc]}/${decodedSlug}`
    } else {
      const locResult = await payload.find({
        collection: 'articles',
        limit: 1,
        locale: loc,
        fallbackLocale: false,
        pagination: false,
        select: { slug: true },
        where: { id: { equals: article.id } },
      })
      const locSlug = locResult.docs?.[0]?.slug
      if (locSlug) {
        languages[loc] = `${serverUrl}/${loc}/archive/${articlesPath[loc]}/${locSlug}`
      }
    }
  }

  const articlesSegment = locale === 'en' ? 'articles' : 'clanky'
  const articlePathname = `/${locale}/archive/${articlesSegment}/${decodedSlug}`

  // If article has its own SEO, use it directly
  if (article.meta?.title || article.meta?.description) {
    const meta = await generateMeta({ doc: article, pathname: articlePathname })
    meta.alternates = { ...meta.alternates, languages }
    return meta
  }

  // Otherwise, resolve template page SEO with article data
  if (templatePage?.meta) {
    const meta = await generateMeta({
      doc: {
        ...article,
        meta: resolveTemplateMeta(templatePage.meta, article),
      },
      pathname: articlePathname,
    })
    meta.alternates = { ...meta.alternates, languages }
    return meta
  }

  // Fallback: use article title as meta
  const meta = await generateMeta({ doc: article, pathname: articlePathname })
  meta.alternates = { ...meta.alternates, languages }
  return meta
}

const queryArticleBySlug = cache(async ({ slug, locale }: { slug: string; locale?: Locale }) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'articles',
    draft,
    limit: 1,
    depth: 3,
    locale: locale || defaultLocale,
    fallbackLocale: defaultLocale,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})

const queryArticleDetailTemplate = cache(async ({ locale }: { locale?: Locale }) => {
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
        equals: 'articleDetail',
      },
    },
  })

  return result.docs?.[0] || null
})
