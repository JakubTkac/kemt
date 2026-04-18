'use client'

import React, { useCallback, useState } from 'react'
import type {
  Subject,
  StudyProgram,
  CompletionType,
  SubjectType,
  ObligationType,
  SubjectTranslation,
} from '@/payload-types'
import { SubjectCard } from '@/components/SubjectCard'
import { ArticlesPagination } from '@/components/ArticlesPagination'
import { Search, X, Loader2, ChevronDown } from 'lucide-react'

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
  pageLabel?: string
  paginationAriaLabel?: string
  locale?: string
}

async function fetchSubjects(params: {
  locale: string
  page: number
  search?: string | null
  program?: string | null
  completion?: string | null
  type?: string | null
  semester?: string | null
  degree?: string | null
  year?: string | null
  obligation?: string | null
  profile?: string | null
}) {
  const qs = new URLSearchParams()
  qs.set('limit', '12')
  qs.set('page', String(params.page))
  qs.set('sort', 'code')
  qs.set('depth', '1')
  qs.set('locale', params.locale)

  if (params.search) {
    qs.set('where[or][0][name][like]', params.search)
    qs.set('where[or][1][code][like]', params.search)
    qs.set('where[or][2][abbreviation][like]', params.search)
  }
  if (params.program) qs.set('where[studyPrograms][equals]', params.program)
  if (params.completion) qs.set('where[completionType][equals]', params.completion)
  if (params.type) qs.set('where[subjectType][equals]', params.type)
  if (params.semester) qs.set('where[semester][equals]', params.semester)
  if (params.degree) qs.set('where[degreeLevel][equals]', params.degree)
  if (params.year) qs.set('where[recommendedYear][equals]', params.year)
  if (params.obligation) qs.set('where[obligationType][equals]', params.obligation)
  if (params.profile) qs.set('where[profileSubjectType][equals]', params.profile)

  const res = await fetch(`/api/subjects?${qs.toString()}`)
  if (!res.ok) throw new Error('Failed to fetch subjects')
  return res.json()
}

export const SubjectListingClient: React.FC<SubjectListingClientProps> = ({
  subjects: initialSubjects,
  totalPages: initialTotalPages,
  currentPage: initialPage,
  programs,
  completionTypes,
  subjectTypes,
  obligationTypes,
  activeSearch: initialSearch,
  activeProgram: initialProgram,
  activeCompletion: initialCompletion,
  activeType: initialType,
  activeSemester: initialSemester,
  activeDegree: initialDegree,
  activeYear: initialYear,
  activeObligation: initialObligation,
  activeProfile: initialProfile,
  translations,
  pageLabel,
  paginationAriaLabel,
  locale = 'sk',
}) => {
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

  // Local filter state
  const [subjects, setSubjects] = useState(initialSubjects)
  const [totalPages, setTotalPages] = useState(initialTotalPages)
  const [page, setPage] = useState(initialPage)
  const [loading, setLoading] = useState(false)

  const [searchValue, setSearchValue] = useState(initialSearch || '')
  const [activeSearch, setActiveSearch] = useState(initialSearch)
  const [activeProgram, setActiveProgram] = useState(initialProgram)
  const [activeCompletion, setActiveCompletion] = useState(initialCompletion)
  const [activeType, setActiveType] = useState(initialType)
  const [activeSemester, setActiveSemester] = useState(initialSemester)
  const [activeDegree, setActiveDegree] = useState(initialDegree)
  const [activeYear, setActiveYear] = useState(initialYear)
  const [activeObligation, setActiveObligation] = useState(initialObligation)
  const [activeProfile, setActiveProfile] = useState(initialProfile)

  const doFetch = useCallback(
    async (filters: {
      page: number
      search: string | null
      program: string | null
      completion: string | null
      type: string | null
      semester: string | null
      degree: string | null
      year: string | null
      obligation: string | null
      profile: string | null
    }) => {
      setLoading(true)
      try {
        const result = await fetchSubjects({ locale, ...filters })
        setSubjects(result.docs)
        setTotalPages(result.totalPages)
        setPage(result.page)
      } catch {
        // keep current state
      } finally {
        setLoading(false)
      }

      // Update URL without navigation
      const params = new URLSearchParams()
      if (filters.search) params.set('search', filters.search)
      if (filters.program) params.set('program', filters.program)
      if (filters.completion) params.set('completion', filters.completion)
      if (filters.type) params.set('type', filters.type)
      if (filters.semester) params.set('semester', filters.semester)
      if (filters.degree) params.set('degree', filters.degree)
      if (filters.year) params.set('year', filters.year)
      if (filters.obligation) params.set('obligation', filters.obligation)
      if (filters.profile) params.set('profile', filters.profile)
      if (filters.page > 1) params.set('page', String(filters.page))
      const qs = params.toString()
      window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname)
    },
    [locale],
  )

  const currentFilters = () => ({
    search: activeSearch,
    program: activeProgram,
    completion: activeCompletion,
    type: activeType,
    semester: activeSemester,
    degree: activeDegree,
    year: activeYear,
    obligation: activeObligation,
    profile: activeProfile,
  })

  const updateFilter = (key: string, value: string | null) => {
    const setters: Record<string, (v: string | null) => void> = {
      search: setActiveSearch,
      program: setActiveProgram,
      completion: setActiveCompletion,
      type: setActiveType,
      semester: setActiveSemester,
      degree: setActiveDegree,
      year: setActiveYear,
      obligation: setActiveObligation,
      profile: setActiveProfile,
    }
    setters[key]?.(value)
    const filters = { ...currentFilters(), [key]: value }
    doFetch({ page: 1, ...filters })
  }

  const togglePill = (key: string, value: string, active: string | null) => {
    updateFilter(key, active === value ? null : value)
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateFilter('search', searchValue || null)
  }

  const handlePageChange = (newPage: number) => {
    doFetch({ page: newPage, ...currentFilters() })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const pillClass = (isActive: boolean) =>
    `flex items-center gap-2 px-4 py-2 text-sm transition-all border ${
      isActive
        ? 'bg-primary text-primary-foreground border-primary'
        : 'bg-white text-foreground border-border hover:bg-secondary'
    }`

  const listingHeading = t.listingHeading || 'Predmety'

  return (
    <section className="container mx-auto px-4" aria-label={listingHeading}>
      <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
        {listingHeading}
      </h1>

      {/* Filters */}
      <div className="flex w-full flex-col border-b pb-8 gap-6">
        {/* Search row */}
        <form onSubmit={handleSearchSubmit} className="flex w-full max-w-md">
          <input
            type="search"
            placeholder={t.searchPlaceholder || 'Hľadať...'}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="h-14 min-w-0 flex-1 bg-secondary px-4 text-base placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <button
            type="submit"
            className="h-14 w-14 flex items-center justify-center bg-foreground text-background flex-shrink-0"
            aria-label={t.searchPlaceholder || 'Hľadať'}
          >
            <Search className="w-5 h-5" />
          </button>
        </form>

        {/* Dropdowns row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="relative">
            <select
              value={activeProgram || ''}
              onChange={(e) => updateFilter('program', e.target.value || null)}
              className="h-14 w-full appearance-none bg-secondary px-4 pr-12 text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">
                {t.programFilter || 'Študijný program'}: {t.allOption || 'Všetky'}
              </option>
              {programs.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground" aria-hidden="true" />
          </div>

          <div className="relative">
            <select
              value={activeCompletion || ''}
              onChange={(e) => updateFilter('completion', e.target.value || null)}
              className="h-14 w-full appearance-none bg-secondary px-4 pr-12 text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">
                {t.completionTypeFilter || 'Typ ukončenia'}: {t.allOption || 'Všetky'}
              </option>
              {completionTypes.map((ct) => (
                <option key={ct.id} value={ct.id}>
                  {ct.title}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground" aria-hidden="true" />
          </div>

          <div className="relative">
            <select
              value={activeType || ''}
              onChange={(e) => updateFilter('type', e.target.value || null)}
              className="h-14 w-full appearance-none bg-secondary px-4 pr-12 text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">
                {t.subjectTypeFilter || 'Typ predmetu'}: {t.allOption || 'Všetky'}
              </option>
              {subjectTypes.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.title}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground" aria-hidden="true" />
          </div>

          <div className="relative">
            <select
              value={activeObligation || ''}
              onChange={(e) => updateFilter('obligation', e.target.value || null)}
              className="h-14 w-full appearance-none bg-secondary px-4 pr-12 text-base cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="">
                {t.obligationTypeFilter || 'Typ povinnosti'}: {t.allOption || 'Všetky'}
              </option>
              {obligationTypes.map((ot) => (
                <option key={ot.id} value={ot.id}>
                  {ot.title}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground" aria-hidden="true" />
          </div>
        </div>

        {/* Pills row — each group is an atomic flex unit so the label wraps with its pills */}
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-foreground mr-1">
              {t.semesterFilter || 'Semester'}:
            </span>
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
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-foreground mr-1">
              {t.degreeFilter || 'Stupeň'}:
            </span>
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
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-foreground mr-1">
              {t.yearFilter || 'Ročník'}:
            </span>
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
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-foreground mr-1">
              {t.profileFilter || 'Profilový predmet'}:
            </span>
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
      </div>

      {/* Subject grid */}
      <div
        className={`bg-secondary flex h-fit w-full flex-col gap-4 py-5 mt-6 transition-opacity ${loading ? 'opacity-50' : ''}`}
      >
        {loading && (
          <div className="flex justify-center py-4">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        )}
        {subjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 px-4">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                creditsShort={t?.creditsShort || 'kr.'}
              />
            ))}
          </div>
        ) : (
          !loading && (
            <p className="text-muted-foreground py-8 text-center">
              {t.noResults || 'Žiadne predmety.'}
            </p>
          )
        )}
      </div>

      <ArticlesPagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        pageLabel={pageLabel}
        navAriaLabel={paginationAriaLabel}
      />
    </section>
  )
}
