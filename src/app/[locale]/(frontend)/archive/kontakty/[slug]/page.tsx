import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import { unstable_cache } from 'next/cache'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { generateMeta } from '@/utilities/generateMeta'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { type Locale, locales, defaultLocale } from '@/i18n/config'
import { redirect } from 'next/navigation'
import { getServerSideURL } from '@/utilities/getURL'
import type { ContactTranslation, Media, Subject } from '@/payload-types'
import { toSlug } from '@/utilities/toSlug'
import { getCachedGlobal } from '@/utilities/getGlobals'
import Image from 'next/image'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import type { BreadcrumbItem } from '@/utilities/resolveNavigation'
import { ScheduleTable } from '@/components/ScheduleTable'
import { SubjectReferenceCard } from '@/blocks/SubjectReference/Component'
import { getMediaUrl } from '@/utilities/getMediaUrl'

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

  const [contact, templatePage, t] = await Promise.all([
    queryContactBySlug({ slug: decodedSlug, locale }),
    queryContactDetailTemplate({ locale }),
    getCachedGlobal('contact-translations', 0, locale)() as Promise<ContactTranslation>,
  ])

  if (!contact) {
    const payload = await getPayload({ config: configPromise })
    for (const otherLocale of locales) {
      if (otherLocale === locale) continue
      const otherResult = await payload.find({
        collection: 'contacts',
        limit: 1,
        locale: otherLocale,
        fallbackLocale: false,
        pagination: false,
        where: { slug: { equals: decodedSlug } },
      })
      if (otherResult.docs?.[0]) {
        const currentLocResult = await payload.find({
          collection: 'contacts',
          limit: 1,
          locale,
          fallbackLocale: false,
          pagination: false,
          select: { slug: true },
          where: { id: { equals: otherResult.docs[0].id } },
        })
        const currentSlug = currentLocResult.docs?.[0]?.slug
        if (currentSlug) {
          const pathSegment = contactsPath[locale] || 'kontakty'
          redirect(`/${locale}/archive/${pathSegment}/${currentSlug}`)
        } else {
          const otherPathSegment = contactsPath[otherLocale] || 'kontakty'
          redirect(
            `/${otherLocale}/archive/${otherPathSegment}/${decodedSlug}?localeFallback=${locale}`,
          )
        }
      }
    }
    return <PayloadRedirects url={url} />
  }

  if (templatePage) {
    return (
      <article>
        <PayloadRedirects disableNotFound url={url} />
        {draft && <LivePreviewListener />}
        <RenderBlocks blocks={templatePage.layout} contact={contact} locale={locale} />
      </article>
    )
  }

  const subjects = contact.displaySubjects
    ? (contact.subjects || []).filter((s): s is Subject => typeof s !== 'number')
    : []

  const photo = contact.photo as Media | undefined
  const fullName =
    contact.fullName ||
    [contact.titlesBeforeName, contact.firstName, contact.lastName, contact.titlesAfterName]
      .filter(Boolean)
      .join(' ')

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
    { label: t.breadcrumb || 'Kontakty', href: `/archive/${pathSegment}` },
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
          <div>
            <div className="flex w-full min-w-0 items-center gap-5">
              <div className="relative w-24 h-24 rounded-full overflow-hidden bg-muted flex-shrink-0">
                {photo?.url ? (
                  <Image
                    src={getMediaUrl(photo.url, photo.updatedAt)}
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
                <h1 className="text-2xl font-bold text-foreground">{fullName}</h1>
                {contact.subtitle && (
                  <p className="inline-block self-start text-base text-white bg-primary px-2 py-1">
                    {contact.subtitle}
                  </p>
                )}
              </div>
            </div>
          </div>

          {(contact.phone || contact.email || contact.office) && (
            <div className="flex flex-col gap-7 border-b border-border pb-10">
              <h2
                id={toSlug(t.contactDetailsHeading || 'Kontaktné údaje')}
                className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground"
              >
                <a
                  href={`#${toSlug(t.contactDetailsHeading || 'Kontaktné údaje')}`}
                  className="hover:text-primary transition-colors no-underline text-inherit"
                >
                  {t.contactDetailsHeading || 'Kontaktné údaje'}
                </a>
              </h2>

              <address className="not-italic grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
                {contact.phone && (
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {t.phoneNumberLabel || 'Telefónne číslo'}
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
                      {t.emailLabel || 'E-mail'}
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
                      {t.officeLabel || 'Kancelária'}
                    </h3>
                    <span className="text-sm text-foreground">{contact.office}</span>
                  </div>
                )}
              </address>
            </div>
          )}

          {academicLinks.length > 0 && (
            <div className="flex flex-col gap-7 border-b border-border pb-10">
              <h2
                id={toSlug(t.publicationsHeading || 'Publikácie')}
                className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground"
              >
                <a
                  href={`#${toSlug(t.publicationsHeading || 'Publikácie')}`}
                  className="hover:text-primary transition-colors no-underline text-inherit"
                >
                  {t.publicationsHeading || 'Publikácie'}
                </a>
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

          {subjects.length > 0 && (
            <div className="flex flex-col gap-7 border-b border-border pb-10">
              <h2
                id={toSlug(t.taughtSubjectsHeading || 'Vyučované predmety')}
                className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground"
              >
                <a
                  href={`#${toSlug(t.taughtSubjectsHeading || 'Vyučované predmety')}`}
                  className="hover:text-primary transition-colors no-underline text-inherit"
                >
                  {t.taughtSubjectsHeading || 'Vyučované predmety'}
                </a>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {subjects.map((subject) => (
                  <SubjectReferenceCard key={subject.id} subject={subject} locale={locale} />
                ))}
              </div>
            </div>
          )}

          {contact.layout && contact.layout.length > 0 && (
            <RenderBlocks blocks={contact.layout} contact={contact} locale={locale} />
          )}

          {contact.maisId && contact.displaySchedule && (
            <div className="flex flex-col gap-7 border-t border-border pt-10">
              <h2
                id={toSlug(t.scheduleHeading || 'Rozvrh')}
                className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground"
              >
                <a
                  href={`#${toSlug(t.scheduleHeading || 'Rozvrh')}`}
                  className="hover:text-primary transition-colors no-underline text-inherit"
                >
                  {t.scheduleHeading || 'Rozvrh'}
                </a>
              </h2>
              <ScheduleTable
                maisId={contact.maisId}
                locale={locale}
                translations={{
                  dayLabel: t.scheduleDayLabel,
                  typeLecture: t.scheduleTypeLecture,
                  typeLab: t.scheduleTypeLab,
                  typeNumerical: t.scheduleTypeNumerical,
                  typeSeminar: t.scheduleTypeSeminar,
                  typeProject: t.scheduleTypeProject,
                  loadError: t.scheduleLoadError,
                  notAvailable: t.scheduleNotAvailable,
                  noClasses: t.scheduleNoClasses,
                  sourceLabel: t.scheduleSource,
                }}
              />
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

  const contactsSegment = locale === 'en' ? 'contacts' : 'kontakty'
  const meta = await generateMeta({
    doc: contact,
    pathname: `/${locale}/archive/${contactsSegment}/${decodedSlug}`,
  })

  const serverUrl = getServerSideURL()
  const payload = await getPayload({ config: configPromise })
  const languages: Record<string, string> = {}
  for (const loc of locales) {
    if (loc === locale) {
      languages[loc] = `${serverUrl}/${loc}/archive/${contactsPath[loc]}/${decodedSlug}`
    } else {
      const locResult = await payload.find({
        collection: 'contacts',
        limit: 1,
        locale: loc,
        fallbackLocale: false,
        pagination: false,
        select: { slug: true },
        where: { id: { equals: contact.id } },
      })
      const locSlug = locResult.docs?.[0]?.slug
      if (locSlug) {
        languages[loc] = `${serverUrl}/${loc}/archive/${contactsPath[loc]}/${locSlug}`
      }
    }
  }

  return {
    ...meta,
    alternates: { ...meta.alternates, languages },
  }
}

async function fetchContactBySlug(slug: string, locale?: Locale) {
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'contacts',
    limit: 1,
    depth: 3,
    locale: locale || defaultLocale,
    fallbackLocale: defaultLocale,
    pagination: false,
    overrideAccess: true,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
}

const getCachedContact = (slug: string, locale: Locale) =>
  unstable_cache(async () => fetchContactBySlug(slug, locale), ['contacts', slug, locale], {
    tags: [`contacts_${slug}`],
  })

const queryContactBySlug = cache(async ({ slug, locale }: { slug: string; locale?: Locale }) => {
  const { isEnabled: draft } = await draftMode()
  if (draft) return fetchContactBySlug(slug, locale)
  return getCachedContact(slug, locale || defaultLocale)()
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
