import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { generateMeta } from '@/utilities/generateMeta'
import { type Locale, locales, defaultLocale } from '@/i18n/config'
import { getServerSideURL } from '@/utilities/getURL'
import type {
  Contact,
  CompletionType,
  SubjectType,
  StudyProgram,
  ObligationType,
  SubjectTranslation,
  Subject,
} from '@/payload-types'
import { toSlug } from '@/utilities/toSlug'
import type { BreadcrumbItem } from '@/utilities/resolveNavigation'
import { ScheduleTable } from '@/components/ScheduleTable'
import { ContactReferenceCard } from '@/blocks/ContactReference/Component'
import { redirect } from 'next/navigation'
import { getCachedGlobal } from '@/utilities/getGlobals'

const subjectsPath: Record<string, string> = {
  sk: 'predmety',
  en: 'subjects',
}

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const params: { locale: string; slug: string }[] = []

  for (const locale of locales) {
    const subjects = await payload.find({
      collection: 'subjects',
      draft: false,
      limit: 1000,
      locale,
      overrideAccess: false,
      pagination: false,
      select: { slug: true },
    })

    for (const doc of subjects.docs) {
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

export default async function SubjectDetailPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug, locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const pathSegment = subjectsPath[locale] || 'predmety'
  const url = `/archive/${pathSegment}/${decodedSlug}`

  const [subject, templatePage, t] = await Promise.all([
    querySubjectBySlug({ slug: decodedSlug, locale }),
    querySubjectDetailTemplate({ locale }),
    getCachedGlobal('subject-translations', 0, locale)() as Promise<SubjectTranslation>,
  ])

  if (!subject) {
    const payload = await getPayload({ config: configPromise })
    for (const otherLocale of locales) {
      if (otherLocale === locale) continue
      const otherResult = await payload.find({
        collection: 'subjects',
        limit: 1,
        locale: otherLocale,
        fallbackLocale: false,
        pagination: false,
        where: { slug: { equals: decodedSlug } },
      })
      if (otherResult.docs?.[0]) {
        const currentLocResult = await payload.find({
          collection: 'subjects',
          limit: 1,
          locale,
          fallbackLocale: false,
          pagination: false,
          select: { slug: true },
          where: { id: { equals: otherResult.docs[0].id } },
        })
        const currentSlug = currentLocResult.docs?.[0]?.slug
        if (currentSlug) {
          redirect(`/${locale}/archive/${pathSegment}/${currentSlug}`)
        } else {
          const otherPathSegment = subjectsPath[otherLocale] || 'predmety'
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
        <RenderBlocks blocks={templatePage.layout} locale={locale} />
      </article>
    )
  }

  const completionType = subject.completionType as CompletionType | null
  const subjectType = subject.subjectType as SubjectType | null
  const obligationType = subject.obligationType as ObligationType | null
  const teachers = (subject.teachers || []).filter(
    (teacher): teacher is Contact => typeof teacher !== 'number',
  )
  const studyPrograms = (subject.studyPrograms || []).filter(
    (p): p is StudyProgram => typeof p !== 'number',
  )

  const semesterLabels: Record<string, string> = {
    ZS: t.semesterWinter || 'Zimny semester',
    LS: t.semesterSummer || 'Letny semester',
    ZS_LS: t.semesterBoth || 'Zimny + Letny semester',
  }

  const degreeLabels: Record<string, string> = {
    '1': t.degree1 || '1. stupen (Bc.)',
    '2': t.degree2 || '2. stupen (Ing.)',
    '3': t.degree3 || '3. stupen (PhD.)',
  }

  const profileLabels: Record<string, string> = {
    PP: t.profileSubject || 'Profilovy predmet',
    DPP: t.furtherProfileSubject || 'Dalsi profilovy predmet',
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: t.breadcrumb || 'Predmety', href: `/archive/${pathSegment}` },
    { label: subject.name, href: null },
  ]

  const gradeColors: Record<string, string> = {
    A: '#16a34a',
    B: '#4ade80',
    C: '#facc15',
    D: '#fb923c',
    E: '#f97316',
    FX: '#ef4444',
  }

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
            <div className="flex items-start gap-3 mb-4">
              <span className="font-mono text-lg text-muted-foreground flex-shrink-0">
                {subject.code}
              </span>
              {subject.abbreviation && (
                <span className="text-lg text-muted-foreground">({subject.abbreviation})</span>
              )}
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">{subject.name}</h1>

            <div className="flex flex-wrap gap-2">
              {subject.credits != null && (
                <span className="inline-flex items-center px-3 py-1 text-sm font-medium bg-primary text-white">
                  {subject.credits} {t.credits || 'kreditov'}
                </span>
              )}
              {subject.semester && (
                <span className="inline-flex items-center px-3 py-1 text-sm font-medium bg-secondary text-foreground">
                  {semesterLabels[subject.semester]}
                </span>
              )}
              {subject.degreeLevel && (
                <span className="inline-flex items-center px-3 py-1 text-sm font-medium bg-secondary text-foreground">
                  {degreeLabels[subject.degreeLevel]}
                </span>
              )}
              {subjectType?.title && (
                <span className="inline-flex items-center px-3 py-1 text-sm font-medium bg-secondary text-foreground">
                  {subjectType.title}
                </span>
              )}
              {completionType?.title && (
                <span className="inline-flex items-center px-3 py-1 text-sm font-medium bg-secondary text-foreground">
                  {completionType.title}
                </span>
              )}
              {obligationType?.title && (
                <span className="inline-flex items-center px-3 py-1 text-sm font-medium bg-secondary text-foreground">
                  {obligationType.title}
                </span>
              )}
              {subject.profileSubjectType && (
                <span className="inline-flex items-center px-3 py-1 text-sm font-medium bg-secondary text-foreground">
                  {profileLabels[subject.profileSubjectType]}
                </span>
              )}
            </div>
          </div>

          {studyPrograms.length > 0 && (
            <div className="flex flex-col gap-4 border-b border-border pb-10">
              <h2
                id={toSlug(t.studyProgramsHeading || 'Študijné programy')}
                className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground"
              >
                <a
                  href={`#${toSlug(t.studyProgramsHeading || 'Študijné programy')}`}
                  className="hover:text-primary transition-colors no-underline text-inherit"
                >
                  {t.studyProgramsHeading || 'Študijné programy'}
                </a>
              </h2>
              <div className="flex flex-wrap gap-2">
                {studyPrograms.map((prog) => (
                  <span
                    key={prog.id}
                    className="inline-flex items-center px-3 py-1 text-sm bg-secondary text-foreground"
                  >
                    {prog.title}
                  </span>
                ))}
              </div>
            </div>
          )}

          {(subject.teachingForm ||
            subject.studyMethod ||
            subject.language ||
            subject.weeklyHours ||
            subject.semesterHours) && (
            <div className="flex flex-col gap-4 border-b border-border pb-10">
              <h2
                id={toSlug(t.teachingInfoHeading || 'Informácie o výučbe')}
                className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground"
              >
                <a
                  href={`#${toSlug(t.teachingInfoHeading || 'Informácie o výučbe')}`}
                  className="hover:text-primary transition-colors no-underline text-inherit"
                >
                  {t.teachingInfoHeading || 'Informácie o výučbe'}
                </a>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-5">
                {subject.teachingForm && (
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {t.teachingFormLabel || 'Forma výučby'}
                    </h3>
                    <span className="text-sm text-muted-foreground">{subject.teachingForm}</span>
                  </div>
                )}
                {subject.studyMethod && (
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {t.studyMethodLabel || 'Metóda štúdia'}
                    </h3>
                    <span className="text-sm text-muted-foreground">{subject.studyMethod}</span>
                  </div>
                )}
                {subject.language && (
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {t.languageLabel || 'Jazyk'}
                    </h3>
                    <span className="text-sm text-muted-foreground">{subject.language}</span>
                  </div>
                )}
                {subject.weeklyHours && (
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {t.weeklyHoursLabel || 'Hodiny za týždeň (denná)'}
                    </h3>
                    <span className="text-sm text-muted-foreground">{subject.weeklyHours}</span>
                  </div>
                )}
                {subject.semesterHours && (
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">
                      {t.semesterHoursLabel || 'Hodiny za semester (externá)'}
                    </h3>
                    <span className="text-sm text-muted-foreground">{subject.semesterHours}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {(teachers.length > 0 || subject.teacherNames) && (
            <div className="flex flex-col gap-4 border-b border-border pb-10">
              <h2
                id={toSlug(t.teachersHeading || 'Vyučujúci')}
                className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground"
              >
                <a
                  href={`#${toSlug(t.teachersHeading || 'Vyučujúci')}`}
                  className="hover:text-primary transition-colors no-underline text-inherit"
                >
                  {t.teachersHeading || 'Vyučujúci'}
                </a>
              </h2>
              {teachers.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {teachers.map((teacher) => (
                    <ContactReferenceCard key={teacher.id} contact={teacher} locale={locale} />
                  ))}
                </div>
              ) : (
                subject.teacherNames && (
                  <p className="text-sm text-muted-foreground whitespace-pre-line">
                    {subject.teacherNames}
                  </p>
                )
              )}
            </div>
          )}

          {subject.maisId && (
            <div className="flex flex-col gap-4 border-b border-border pb-10">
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
                maisId={subject.maisId}
                locale={locale}
                type="subject"
                semester={subject.semester || undefined}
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

          {subject.prerequisites && (
            <ContentSection
              title={t.prerequisitesHeading || 'Podmieňujúce predmety'}
              content={subject.prerequisites}
            />
          )}

          {subject.learningOutcomes && (
            <ContentSection
              title={t.learningOutcomesHeading || 'Výsledky vzdelávania'}
              content={subject.learningOutcomes}
            />
          )}

          {subject.courseOutline && (
            <ContentSection
              title={t.courseOutlineHeading || 'Stručná osnova predmetu'}
              content={subject.courseOutline}
            />
          )}

          {subject.completionConditions && (
            <ContentSection
              title={t.completionConditionsHeading || 'Podmienky na absolvovanie'}
              content={subject.completionConditions}
            />
          )}

          {subject.recommendedLiterature && (
            <ContentSection
              title={t.recommendedLiteratureHeading || 'Odporúčaná literatúra'}
              content={subject.recommendedLiterature}
            />
          )}

          {subject.notes && (
            <ContentSection title={t.notesHeading || 'Poznámky'} content={subject.notes} />
          )}

          {subject.gradeDistribution &&
            subject.totalGradedStudents != null &&
            subject.totalGradedStudents > 0 && (
              <div className="flex flex-col gap-4 border-b border-border pb-10">
                <h2
                  id={toSlug(t.gradeDistributionHeading || 'Hodnotenie')}
                  className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground"
                >
                  <a
                    href={`#${toSlug(t.gradeDistributionHeading || 'Hodnotenie')}`}
                    className="hover:text-primary transition-colors no-underline text-inherit"
                  >
                    {t.gradeDistributionHeading || 'Hodnotenie'}
                  </a>
                </h2>
                <p className="text-sm text-muted-foreground">
                  {t.totalGradedStudentsLabel || 'Celkový počet hodnotených študentov'}:{' '}
                  <strong>{subject.totalGradedStudents}</strong>
                </p>

                <figure className="flex flex-col gap-4">
                  <div className="flex w-full h-8 overflow-hidden rounded">
                    {(['A', 'B', 'C', 'D', 'E', 'FX'] as const).map((grade) => {
                      const raw = subject.gradeDistribution?.[grade] || '0%'
                      const pct = parseFloat(raw)
                      if (pct <= 0) return null
                      return (
                        <div
                          key={grade}
                          className="flex items-center justify-center text-xs font-bold text-white"
                          style={{ width: `${pct}%`, backgroundColor: gradeColors[grade] }}
                          title={`${grade}: ${raw}`}
                        >
                          {pct >= 5 ? grade : ''}
                        </div>
                      )
                    })}
                  </div>

                  <figcaption className="flex flex-wrap gap-4">
                    {(['A', 'B', 'C', 'D', 'E', 'FX'] as const).map((grade) => {
                      const raw = subject.gradeDistribution?.[grade] || '0%'
                      return (
                        <div key={grade} className="flex items-center gap-1.5 text-sm">
                          <span
                            className="w-3 h-3 rounded-sm"
                            style={{ backgroundColor: gradeColors[grade] }}
                          />
                          <span className="font-medium">{grade}</span>
                          <span className="text-muted-foreground">{raw}</span>
                        </div>
                      )
                    })}
                  </figcaption>
                </figure>
              </div>
            )}

          {subject.layout && subject.layout.length > 0 && (
            <RenderBlocks blocks={subject.layout} locale={locale} />
          )}
        </div>
      </div>
    </article>
  )
}

function ContentSection({ title, content }: { title: string; content: string }) {
  const id = toSlug(title)
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-10">
      <h2 id={id} className="border-l-4 border-primary pl-3 text-2xl font-bold text-foreground">
        <a
          href={`#${id}`}
          className="hover:text-primary transition-colors no-underline text-inherit"
        >
          {title}
        </a>
      </h2>
      <p className="text-sm text-foreground whitespace-pre-line leading-relaxed">{content}</p>
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug, locale = defaultLocale } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)
  const subject = await querySubjectBySlug({ slug: decodedSlug, locale })
  const serverUrl = getServerSideURL()

  if (!subject) {
    return { title: 'Not Found' }
  }

  const payload = await getPayload({ config: configPromise })
  const languages: Record<string, string> = {}
  for (const loc of locales) {
    if (loc === locale) {
      languages[loc] = `${serverUrl}/${loc}/archive/${subjectsPath[loc]}/${decodedSlug}`
    } else {
      const locResult = await payload.find({
        collection: 'subjects',
        limit: 1,
        locale: loc,
        fallbackLocale: false,
        pagination: false,
        select: { slug: true },
        where: { id: { equals: subject.id } },
      })
      const locSlug = locResult.docs?.[0]?.slug
      if (locSlug) {
        languages[loc] = `${serverUrl}/${loc}/archive/${subjectsPath[loc]}/${locSlug}`
      }
    }
  }

  const subjectsSegment = locale === 'en' ? 'subjects' : 'predmety'
  const seoMeta = await generateMeta({
    doc: subject as Partial<Subject>,
    pathname: `/${locale}/archive/${subjectsSegment}/${decodedSlug}`,
  })

  return {
    ...seoMeta,
    alternates: { ...seoMeta.alternates, languages },
  }
}

const querySubjectBySlug = cache(async ({ slug, locale }: { slug: string; locale?: Locale }) => {
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'subjects',
    draft,
    limit: 1,
    depth: 3,
    locale: locale || defaultLocale,
    fallbackLocale: defaultLocale,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: { equals: slug },
    },
  })

  return result.docs?.[0] || null
})

const querySubjectDetailTemplate = cache(async ({ locale }: { locale?: Locale }) => {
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
      pageType: { equals: 'subjectDetail' },
    },
  })

  return result.docs?.[0] || null
})
