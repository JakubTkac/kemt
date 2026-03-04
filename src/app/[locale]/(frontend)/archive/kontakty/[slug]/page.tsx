import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import RichText from '@/components/RichText'
import { generateMeta } from '@/utilities/generateMeta'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { type Locale, locales, defaultLocale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import type { Media, Subject } from '@/payload-types'
import Image from 'next/image'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import type { BreadcrumbItem } from '@/utilities/resolveNavigation'
import { ScheduleTable } from '@/components/ScheduleTable'

const contactsPath: Record<string, string> = {
  sk: 'kontakty',
  en: 'contacts',
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const params: { locale: string; slug: string }[] = []

  for (const locale of locales) {
    const contacts = await payload.find({
      collection: 'contacts',
      draft: false,
      limit: 1000,
      locale,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
      },
    })

    for (const doc of contacts.docs) {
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

export default async function ContactDetailPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug, locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const url = `/archive/kontakty/${decodedSlug}`

  const [contact, templatePage] = await Promise.all([
    queryContactBySlug({ slug: decodedSlug, locale }),
    queryContactDetailTemplate({ locale }),
  ])

  if (!contact) {
    return <PayloadRedirects url={url} />
  }

  // Use template page layout if it exists, otherwise render contact directly
  if (templatePage) {
    return (
      <article>
        <PayloadRedirects disableNotFound url={url} />
        {draft && <LivePreviewListener />}
        <RenderBlocks blocks={templatePage.layout} contact={contact} locale={locale} />
      </article>
    )
  }

  const subjectsPath: Record<string, string> = { sk: 'predmety', en: 'subjects' }
  const subjectPathSegment = subjectsPath[locale] || 'predmety'
  const subjects = contact.displaySubjects
    ? ((contact.subjects || []).filter((s): s is Subject => typeof s !== 'number'))
    : []

  const photo = contact.photo as Media | undefined
  const fullName =
    contact.fullName ||
    [contact.titlesBeforeName, contact.firstName, contact.lastName, contact.titlesAfterName]
      .filter(Boolean)
      .join(' ')

  const isSk = locale === 'sk'

  // Academic profile links
  const academicLinks: { label: string; href: string }[] = []
  if (contact.orcid) {
    academicLinks.push({ label: 'ORCID', href: `https://orcid.org/${contact.orcid}` })
  }
  if (contact.publons) {
    academicLinks.push({
      label: 'Publons',
      href: `https://publons.com/researcher/${contact.publons}`,
    })
  }
  if (contact.wos) {
    academicLinks.push({ label: 'Web of Science', href: contact.wos })
  }
  if (contact.scopus) {
    academicLinks.push({
      label: 'Scopus',
      href: `https://www.scopus.com/authid/detail.uri?authorId=${contact.scopus}`,
    })
  }

  const pathSegment = contactsPath[locale] || 'kontakty'
  const breadcrumbs: BreadcrumbItem[] = [
    { label: isSk ? 'Kontakty' : 'Contacts', href: `/archive/${pathSegment}` },
    { label: fullName, href: null },
  ]

  return (
    <article>
      <PayloadRedirects disableNotFound url={url} />
      {draft && <LivePreviewListener />}

      <div className="container mx-auto px-4 my-16">
        <div className="pb-14">
          <Breadcrumbs items={breadcrumbs} locale={locale} />
        </div>

        <div className="flex flex-col gap-10">
          {/* Header: photo + name + subtitle badge */}
          <div>
            <div className="flex w-full min-w-0 items-center gap-5">
              <div className="relative w-24 h-24 rounded-full overflow-hidden bg-muted flex-shrink-0">
                {photo?.url ? (
                  <Image
                    src={photo.url}
                    alt={fullName}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground text-2xl font-semibold">
                    {contact.firstName?.[0] || ''}
                    {contact.lastName?.[0] || ''}
                  </div>
                )}
              </div>
              <div className="flex min-w-0 flex-col gap-2">
                <h1 className="text-2xl font-bold text-[#111111]">{fullName}</h1>
                {contact.subtitle && (
                  <p className="inline-block self-start text-base text-white bg-primary px-2 py-1">
                    {contact.subtitle}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Contact details section */}
          {(contact.phone || contact.email || contact.office) && (
            <div className="flex flex-col gap-7 border-b border-border pb-10">
              <h2 className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground">
                {isSk ? 'Kontaktné údaje' : 'Contact details'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
                {contact.phone && (
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {isSk ? 'Telefónne číslo' : 'Phone Number'}
                    </h3>
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, '')}`}
                      className="text-sm text-primary hover:underline"
                    >
                      {contact.phone}
                    </a>
                  </div>
                )}
                {contact.email && (
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {isSk ? 'E-mail' : 'Email'}
                    </h3>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-sm text-primary hover:underline"
                    >
                      {contact.email}
                    </a>
                  </div>
                )}
                {contact.office && (
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {isSk ? 'Kancelária' : 'Office'}
                    </h3>
                    <span className="text-sm text-foreground">{contact.office}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Academic profiles */}
          {academicLinks.length > 0 && (
            <div className="flex flex-col gap-7 border-b border-border pb-10">
              <h2 className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground">
                {isSk ? 'Publikácie' : 'Publications'}
              </h2>

              <ul className="flex flex-col gap-3">
                {academicLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:underline"
                    >
                      <span className="text-sm">{link.label}</span>
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"
                        />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Subjects */}
          {subjects.length > 0 && (
            <div className="flex flex-col gap-7 border-b border-border pb-10">
              <h2 className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground">
                {isSk ? 'Vyučované predmety' : 'Taught Subjects'}
              </h2>
              <ul className="flex flex-col gap-2">
                {subjects.map((subject) => (
                  <li key={subject.id}>
                    {subject.slug ? (
                      <Link
                        href={`/archive/${subjectPathSegment}/${subject.slug}`}
                        className="text-primary hover:underline"
                      >
                        {subject.name}
                        {subject.abbreviation && (
                          <span className="text-muted-foreground ml-1">({subject.abbreviation})</span>
                        )}
                      </Link>
                    ) : (
                      <span className="text-foreground">{subject.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Rich text content */}
          {contact.content && (
            <div className="flex w-full h-auto flex-col gap-7">
              <RichText data={contact.content} enableGutter={false} enableProse={false} />
            </div>
          )}

          {/* MAIS Schedule */}
          {contact.maisId && contact.displaySchedule && (
            <div className="flex flex-col gap-7 border-t border-border pt-10">
              <h2 className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground">
                {isSk ? 'Rozvrh' : 'Schedule'}
              </h2>
              <ScheduleTable maisId={contact.maisId} locale={locale} />
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug, locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)

  const contact = await queryContactBySlug({ slug: decodedSlug, locale })

  if (!contact) {
    return generateMeta({ doc: null })
  }

  const serverUrl = getServerSideURL()
  const languages: Record<string, string> = {}
  for (const loc of locales) {
    languages[loc] = `${serverUrl}/${loc}/archive/${contactsPath[loc]}/${decodedSlug}`
  }

  return {
    title: contact.fullName || `${contact.firstName} ${contact.lastName}`,
    description: contact.subtitle || undefined,
    alternates: { languages },
  }
}

const queryContactBySlug = cache(async ({ slug, locale }: { slug: string; locale?: Locale }) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'contacts',
    draft,
    limit: 1,
    depth: 2,
    locale: locale || defaultLocale,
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

const queryContactDetailTemplate = cache(async ({ locale }: { locale?: Locale }) => {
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
        equals: 'contactDetail',
      },
    },
  })

  return result.docs?.[0] || null
})
