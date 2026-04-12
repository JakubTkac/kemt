import React from 'react'
import Link from 'next/link'
import type { Subject, SubjectTranslation } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { Locale } from '@/i18n/config'

const subjectsPath: Record<string, string> = {
  sk: 'predmety',
  en: 'subjects',
}

const semesterLabels: Record<string, Record<string, string>> = {
  sk: { ZS: 'Zimný', LS: 'Letný', ZS_LS: 'Oba' },
  en: { ZS: 'Winter', LS: 'Summer', ZS_LS: 'Both' },
}

export function SubjectReferenceCard({
  subject,
  locale,
  creditsShort,
  translatedSemesterLabels,
}: {
  subject: Subject
  locale: string
  creditsShort?: string
  translatedSemesterLabels?: Record<string, string>
}) {
  const pathSegment = subjectsPath[locale] || 'predmety'
  const href = subject.slug ? `/archive/${pathSegment}/${subject.slug}` : null
  const abbr = subject.abbreviation || subject.code || '?'
  const semLabelsToUse = translatedSemesterLabels || semesterLabels[locale] || semesterLabels.sk
  const semLabel = subject.semester
    ? semLabelsToUse[subject.semester]
    : null

  const meta = [
    subject.credits != null ? `${subject.credits} ${creditsShort || 'kr.'}` : null,
    semLabel,
  ]
    .filter(Boolean)
    .join(' · ')

  const card = (
    <div className="group flex w-full min-w-0 items-center gap-5 align-middle">
      <div className="relative w-[80px] h-[80px] flex-shrink-0 flex items-center justify-center bg-primary/15 text-foreground">
        <span className="text-sm font-bold leading-tight text-center px-1">{abbr}</span>
        {href && (
          <div className="absolute inset-0 flex items-center justify-center bg-primary opacity-0 group-hover:opacity-90 transition-opacity">
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-base font-bold text-foreground leading-tight">{subject.name}</span>
        {meta && <span className="text-sm text-muted-foreground">{meta}</span>}
      </div>
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="no-underline">
        {card}
      </Link>
    )
  }

  return card
}

export const SubjectReferenceBlockComponent = async ({
  subjects,
  locale = 'sk',
}: {
  subjects?: (Subject | number)[]
  locale?: string
}) => {
  if (!subjects || subjects.length === 0) return null

  const populated = subjects.filter(
    (s): s is Subject => typeof s !== 'number',
  )

  if (populated.length === 0) return null

  const t = (await getCachedGlobal('subject-translations', 0, locale as Locale)()) as SubjectTranslation
  const translatedSemesterLabels: Record<string, string> = {
    ZS: t.semesterWinterShort || 'Zimný',
    LS: t.semesterSummerShort || 'Letný',
    ZS_LS: t.semesterBothShort || 'Oba',
  }

  return (
    <div className="container">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {populated.map((subject) => (
          <SubjectReferenceCard
            key={subject.id}
            subject={subject}
            locale={locale}
            creditsShort={t.creditsShort || 'kr.'}
            translatedSemesterLabels={translatedSemesterLabels}
          />
        ))}
      </div>
    </div>
  )
}
