import React from 'react'
import type { Subject, SubjectTranslation } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { Locale } from '@/i18n/config'
import { SubjectReferenceCard } from './Card'
import { cn } from '@/utilities/ui'
export { SubjectReferenceCard } from './Card'

export const SubjectReferenceBlockComponent = async ({
  subjects,
  locale = 'sk',
  nestedRichText = false,
}: {
  subjects?: (Subject | number)[]
  locale?: string
  nestedRichText?: boolean
}) => {
  if (!subjects || subjects.length === 0) return null

  const populated = subjects.filter((s): s is Subject => typeof s !== 'number')

  if (populated.length === 0) return null

  const t = (await getCachedGlobal(
    'subject-translations',
    0,
    locale as Locale,
  )()) as SubjectTranslation
  const translatedSemesterLabels: Record<string, string> = {
    ZS: t.semesterWinterShort || 'Zimný',
    LS: t.semesterSummerShort || 'Letný',
    ZS_LS: t.semesterBothShort || 'Oba',
  }

  return (
    <div className={cn(!nestedRichText && 'container mx-auto px-px-sm')}>
      <div
        className={cn(
          'grid grid-cols-1 gap-sp-md',
          !nestedRichText && 'md:grid-cols-2 xl:grid-cols-3',
        )}
      >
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
