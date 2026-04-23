import React from 'react'
import Link from 'next/link'
import type { Subject } from '@/payload-types'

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
  const semLabel = subject.semester ? semLabelsToUse[subject.semester] : null

  const meta = [
    subject.credits != null ? `${subject.credits} ${creditsShort || 'kr.'}` : null,
    semLabel,
  ]
    .filter(Boolean)
    .join(' · ')

  const card = (
    <div className="group flex w-full min-w-0 items-center gap-sp align-middle">
      <div className="relative flex aspect-square w-element-md max-w-[25%] items-center justify-center bg-primary/15 text-foreground">
        <span className="text-block-sm font-bold leading-tight text-center px-1">{abbr}</span>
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
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="break-words text-block-base font-bold text-foreground leading-tight">
          {subject.name}
        </span>
        {meta && <span className="break-words text-block-sm text-muted-foreground">{meta}</span>}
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
