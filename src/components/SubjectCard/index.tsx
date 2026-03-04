'use client'

import React from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import type { Subject, CompletionType, SubjectType } from '@/payload-types'
import { cn } from '@/utilities/ui'

const subjectsPath: Record<string, string> = {
  sk: 'predmety',
  en: 'subjects',
}

const semesterLabels: Record<string, Record<string, string>> = {
  sk: { ZS: 'Zimný', LS: 'Letný', ZS_LS: 'Oba' },
  en: { ZS: 'Winter', LS: 'Summer', ZS_LS: 'Both' },
}

const degreeLabels: Record<string, Record<string, string>> = {
  sk: { '1': 'Bc.', '2': 'Ing.', '3': 'PhD.' },
  en: { '1': 'Bc.', '2': 'Eng.', '3': 'PhD.' },
}

const obligationLabels: Record<string, Record<string, string>> = {
  sk: { P: 'Povinný', PV: 'Povinne vol.', V: 'Výberový' },
  en: { P: 'Compulsory', PV: 'Comp.-elective', V: 'Elective' },
}

const profileLabels: Record<string, Record<string, string>> = {
  sk: { PP: 'Profilový', DPP: 'Ďalší profilový' },
  en: { PP: 'Profile', DPP: 'Further profile' },
}

interface SubjectCardProps {
  subject: Subject
  className?: string
}

export const SubjectCard: React.FC<SubjectCardProps> = ({ subject, className }) => {
  const params = useParams()
  const locale = (params?.locale as string) || 'sk'
  const pathSegment = subjectsPath[locale] || 'predmety'

  const completionType = subject.completionType as CompletionType | null
  const subjectType = subject.subjectType as SubjectType | null
  const semLabel = subject.semester
    ? (semesterLabels[locale] || semesterLabels.sk)[subject.semester]
    : null
  const degLabel = subject.degreeLevel
    ? (degreeLabels[locale] || degreeLabels.sk)[subject.degreeLevel]
    : null

  return (
    <Link
      href={`/archive/${pathSegment}/${subject.slug}`}
      className={cn('block group', className)}
    >
      <div className="bg-white p-4 sm:px-6 sm:py-5 hover:shadow-md transition-shadow">
        {/* Top: name (left) + abbreviation (right) */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-bold text-foreground leading-tight">{subject.name}</h3>
          {subject.abbreviation && (
            <span className="text-sm text-muted-foreground flex-shrink-0">
              {subject.abbreviation}
            </span>
          )}
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2">
          {subject.credits != null && (
            <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-primary text-primary-foreground">
              {subject.credits} {locale === 'sk' ? 'kr.' : 'cr.'}
            </span>
          )}
          {semLabel && (
            <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-[#F3F3F3] text-foreground">
              {semLabel}
            </span>
          )}
          {degLabel && (
            <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-[#F3F3F3] text-foreground">
              {degLabel}
            </span>
          )}
          {subjectType?.title && (
            <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-[#F3F3F3] text-foreground">
              {subjectType.title}
            </span>
          )}
          {completionType?.title && (
            <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-[#F3F3F3] text-foreground">
              {completionType.title}
            </span>
          )}
          {subject.obligationType && (
            <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-[#F3F3F3] text-foreground">
              {(obligationLabels[locale] || obligationLabels.sk)[subject.obligationType]}
            </span>
          )}
          {subject.profileSubjectType && (
            <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-[#F3F3F3] text-foreground">
              {(profileLabels[locale] || profileLabels.sk)[subject.profileSubjectType]}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
