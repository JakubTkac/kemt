import React from 'react'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import type { SubjectListingBlock, SubjectTranslation } from '@/payload-types'
import type { Locale } from '@/i18n/config'
import type { Where } from 'payload'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { SubjectListingClient } from '@/app/[locale]/(frontend)/archive/predmety/SubjectListingClient'

type Props = SubjectListingBlock & {
  locale?: Locale
  searchParams?: Record<string, string | undefined>
}

export const SubjectListingBlockComponent: React.FC<Props> = async (props) => {
  const { perPage, locale, searchParams } = props

  const payload = await getPayload({ config: configPromise })
  const translations = (await getCachedGlobal('subject-translations', 0, locale)()) as SubjectTranslation

  const currentPage = Math.max(1, parseInt(searchParams?.page || '1', 10))
  const searchQuery = searchParams?.search || null
  const programId = searchParams?.program || null
  const completionId = searchParams?.completion || null
  const typeId = searchParams?.type || null
  const semester = searchParams?.semester || null
  const degree = searchParams?.degree || null
  const year = searchParams?.year || null
  const obligation = searchParams?.obligation || null
  const profile = searchParams?.profile || null

  const conditions: Where[] = []

  if (searchQuery) {
    conditions.push({
      or: [
        { name: { like: searchQuery } },
        { code: { like: searchQuery } },
        { abbreviation: { like: searchQuery } },
      ],
    })
  }
  if (programId) conditions.push({ studyPrograms: { equals: programId } })
  if (completionId) conditions.push({ completionType: { equals: completionId } })
  if (typeId) conditions.push({ subjectType: { equals: typeId } })
  if (semester) conditions.push({ semester: { equals: semester } })
  if (degree) conditions.push({ degreeLevel: { equals: degree } })
  if (year) conditions.push({ recommendedYear: { equals: year } })
  if (obligation) conditions.push({ obligationType: { equals: obligation } })
  if (profile) conditions.push({ profileSubjectType: { equals: profile } })

  const where: Where = conditions.length > 1
    ? { and: conditions }
    : conditions.length === 1
      ? conditions[0]
      : {}

  const [subjectsResult, programsResult, completionTypesResult, subjectTypesResult, obligationTypesResult] =
    await Promise.all([
      payload.find({
        collection: 'subjects',
        where,
        sort: 'code',
        limit: perPage ?? 12,
        page: currentPage,
        depth: 1,
        locale: locale || undefined,
      }),
      payload.find({
        collection: 'study-programs',
        limit: 0,
        pagination: false,
        sort: 'title',
        locale: locale || undefined,
      }),
      payload.find({
        collection: 'completion-types',
        limit: 0,
        pagination: false,
        sort: 'title',
        locale: locale || undefined,
      }),
      payload.find({
        collection: 'subject-types',
        limit: 0,
        pagination: false,
        sort: 'title',
        locale: locale || undefined,
      }),
      payload.find({
        collection: 'obligation-types',
        limit: 0,
        pagination: false,
        sort: 'title',
        locale: locale || undefined,
      }),
    ])

  return (
    <SubjectListingClient
      subjects={subjectsResult.docs}
      totalPages={subjectsResult.totalPages}
      currentPage={currentPage}
      programs={programsResult.docs}
      completionTypes={completionTypesResult.docs}
      subjectTypes={subjectTypesResult.docs}
      obligationTypes={obligationTypesResult.docs}
      activeSearch={searchQuery}
      activeProgram={programId}
      activeCompletion={completionId}
      activeType={typeId}
      activeSemester={semester}
      activeDegree={degree}
      activeYear={year}
      activeObligation={obligation}
      activeProfile={profile}
      translations={translations}
      locale={locale || 'sk'}
    />
  )
}
