import React from 'react'
import type { Subject, SubjectTranslation } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'
import type { Locale } from '@/i18n/config'
import { SubjectReferenceCard } from './Card'
export { SubjectReferenceCard } from './Card'

export const SubjectReferenceBlockComponent = async ({
  subjects,
  locale = 'sk',
}: {
  subjects?: (Subject | number)[]
  locale?: string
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
    <div className="container mx-auto px-px-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-sp-md">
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
