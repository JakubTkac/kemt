'use client'

import React, { useCallback, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import type { Subject, StudyProgram, CompletionType, SubjectType, ObligationType, SubjectTranslation } from '@/payload-types'
import { SubjectCard } from '@/components/SubjectCard'
import { ArticlesPagination } from '@/components/ArticlesPagination'
import { Search, X } from 'lucide-react'

interface SubjectListingClientProps {
  subjects: Subject[]
  totalPages: number
  currentPage: number
  programs: StudyProgram[]
  completionTypes: CompletionType[]
  subjectTypes: SubjectType[]
  obligationTypes: ObligationType[]
  activeSearch: string | null
  activeProgram: string | null
  activeCompletion: string | null
  activeType: string | null
  activeSemester: string | null
  activeDegree: string | null
  activeYear: string | null
  activeObligation: string | null
  activeProfile: string | null
  translations?: SubjectTranslation
}

export const SubjectListingClient: React.FC<SubjectListingClientProps> = ({
  subjects,
  totalPages,
  currentPage,
  programs,
  completionTypes,
  subjectTypes,
  obligationTypes,
  activeSearch,
  activeProgram,
  activeCompletion,
  activeType,
  activeSemester,
  activeDegree,
  activeYear,
  activeObligation,
  activeProfile,
  translations,
}) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const t = translations || ({} as SubjectTranslation)

  const semesters: Record<string, string> = {
    ZS: t.semesterWinterShort || 'Zimný',
    LS: t.semesterSummerShort || 'Letný',
    ZS_LS: t.semesterBothShort || 'Oba',
  }
  const degrees: Record<string, string> = {
    '1': t.degree1Short || 'Bc.',
    '2': t.degree2Short || 'Ing.',
    '3': t.degree3Short || 'PhD.',
  }
  const years: Record<string, string> = {
    '1': t.year1 || '1. ročník',
    '2': t.year2 || '2. ročník',
    '3': t.year3 || '3. ročník',
    '4': t.year4 || '4. ročník',
  }
  const profiles: Record<string, string> = {
    PP: t.profilePP || 'Profilový',
    DPP: t.profileDPP || 'Ďalší prof.',
  }

  const [searchValue, setSearchValue] = useState(activeSearch || '')

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString())
      for (const [key, value] of Object.entries(updates)) {
        if (value !== null && value !== '') {
          params.set(key, value)
        } else {
          params.delete(key)
        }
      }
      if (!('page' in updates)) {
        params.delete('page')
      }
      const qs = params.toString()
      router.push(qs ? `?${qs}` : '?', { scroll: false })
    },
    [router, searchParams],
  )

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateParams({ search: searchValue || null })
  }

  const togglePill = (key: string, value: string, active: string | null) => {
    updateParams({ [key]: active === value ? null : value })
  }

  const pillClass = (isActive: boolean) =>
    `flex items-center gap-2 px-4 py-2 text-sm transition-all border ${
      isActive
        ? 'bg-primary text-primary-foreground border-primary'
        : 'bg-white text-foreground border-border hover:bg-secondary'
    }`

  return (
    <section className="container mx-auto px-4">
      <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">{t.listingHeading || 'Predmety'}</h1>

      {/* Filters */}
      <div className="flex w-full flex-col border-b pb-8 gap-6">
        {/* Search row */}
        <form onSubmit={handleSearchSubmit} className="flex w-full max-w-md">
          <input
            type="search"
            placeholder={t.searchPlaceholder || 'Hľadať...'}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="flex-1 h-14 bg-secondary px-4 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="submit"
            className="h-14 w-14 flex items-center justify-center bg-foreground text-background flex-shrink-0"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
        </form>

        {/* Dropdowns row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          <select
            value={activeProgram || ''}
            onChange={(e) => updateParams({ program: e.target.value || null })}
            className="h-14 bg-secondary px-4 text-base"
          >
            <option value="">{t.programFilter || 'Študijný program'}: {t.allOption || 'Všetky'}</option>
            {programs.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>

          <select
            value={activeCompletion || ''}
            onChange={(e) => updateParams({ completion: e.target.value || null })}
            className="h-14 bg-secondary px-4 text-base"
          >
            <option value="">{t.completionTypeFilter || 'Typ ukončenia'}: {t.allOption || 'Všetky'}</option>
            {completionTypes.map((ct) => (
              <option key={ct.id} value={ct.id}>
                {ct.title}
              </option>
            ))}
          </select>

          <select
            value={activeType || ''}
            onChange={(e) => updateParams({ type: e.target.value || null })}
            className="h-14 bg-secondary px-4 text-base"
          >
            <option value="">{t.subjectTypeFilter || 'Typ predmetu'}: {t.allOption || 'Všetky'}</option>
            {subjectTypes.map((st) => (
              <option key={st.id} value={st.id}>
                {st.title}
              </option>
            ))}
          </select>

          <select
            value={activeObligation || ''}
            onChange={(e) => updateParams({ obligation: e.target.value || null })}
            className="h-14 bg-secondary px-4 text-base"
          >
            <option value="">{t.obligationTypeFilter || 'Typ povinnosti'}: {t.allOption || 'Všetky'}</option>
            {obligationTypes.map((ot) => (
              <option key={ot.id} value={ot.id}>
                {ot.title}
              </option>
            ))}
          </select>
        </div>

        {/* Pills row */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-foreground mr-2">{t.semesterFilter || 'Semester'}:</span>
          {(['ZS', 'LS', 'ZS_LS'] as const).map((sem) => (
            <button
              key={sem}
              type="button"
              onClick={() => togglePill('semester', sem, activeSemester)}
              className={pillClass(activeSemester === sem)}
            >
              <span>{semesters[sem]}</span>
              {activeSemester === sem && <X className="w-3 h-3" />}
            </button>
          ))}

          <span className="text-sm font-medium text-foreground ml-4 mr-2">{t.degreeFilter || 'Stupeň'}:</span>
          {(['1', '2', '3'] as const).map((deg) => (
            <button
              key={deg}
              type="button"
              onClick={() => togglePill('degree', deg, activeDegree)}
              className={pillClass(activeDegree === deg)}
            >
              <span>{degrees[deg]}</span>
              {activeDegree === deg && <X className="w-3 h-3" />}
            </button>
          ))}

          <span className="text-sm font-medium text-foreground ml-4 mr-2">{t.yearFilter || 'Ročník'}:</span>
          {(['1', '2', '3', ...(activeDegree === '3' ? ['4'] : [])] as const).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => togglePill('year', yr, activeYear)}
              className={pillClass(activeYear === yr)}
            >
              <span>{years[yr]}</span>
              {activeYear === yr && <X className="w-3 h-3" />}
            </button>
          ))}

          <span className="text-sm font-medium text-foreground ml-4 mr-2">{t.profileFilter || 'Profilový predmet'}:</span>
          {(['PP', 'DPP'] as const).map((pr) => (
            <button
              key={pr}
              type="button"
              onClick={() => togglePill('profile', pr, activeProfile)}
              className={pillClass(activeProfile === pr)}
            >
              <span>{profiles[pr]}</span>
              {activeProfile === pr && <X className="w-3 h-3" />}
            </button>
          ))}
        </div>
      </div>

      {/* Subject grid */}
      <div className="bg-secondary flex h-fit w-full flex-col gap-4 py-5 mt-6">
        {subjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 px-4">
            {subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} creditsShort={t?.creditsShort || 'kr.'} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground py-8 text-center">{t.noResults || 'Žiadne predmety.'}</p>
        )}
      </div>

      <ArticlesPagination currentPage={currentPage} totalPages={totalPages} />
    </section>
  )
}
