export interface SubjectListItem {
  code: string
  name: string
  abbreviation: string
  semester: string
  completionType: string
  credits: number
  subjectType: string
  maisId: string
}

export interface StudyProgram {
  recommendedSemester: string
  program: string
  degree: string
  method: string
}

export interface ProgramPageSubject {
  code: string
  name: string
  abbreviation: string
  year: string // "1", "2", "3"
  semester: string // "ZS", "LS"
  completionType: string
  credits: number
  subjectType: string // "P", "PV", "V" etc.
  profileSubjectType: string // "PP", "DPP", or ""
  maisId: string
}

export interface SubjectDetail {
  code: string
  name: string
  teachingForm: string
  weeklyHours: string
  semesterHours: string
  studyMethod: string
  credits: number
  recommendedSemester: string
  degreeLevel: string
  studyPrograms: StudyProgram[]
  prerequisites: string
  completionConditions: string
  learningOutcomes: string
  courseOutline: string
  recommendedLiterature: string
  notes: string
  language: string
  totalGradedStudents: number
  gradeDistribution: Record<string, string>
  teachers: string[]
  lastModified: string
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim()
}

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\u00a0/g, ' ')
}

function clean(text: string): string {
  return decodeEntities(stripHtml(text)).replace(/\s+/g, ' ').trim()
}

function extractAfterLabel(html: string, label: string): string {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`<b>${escaped}:?</b>\\s*(.+?)(?=<b>|<br/>\\s*<b>|$)`, 's')
  const m = html.match(re)
  if (!m) return ''
  return clean(m[1])
}

function extractMultilineAfterLabel(html: string, label: string): string {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`<b>${escaped}:?</b>\\s*<br/>(.*?)(?=</td>)`, 's')
  const m = html.match(re)
  if (!m) return ''
  return m[1]
    .split(/<br\s*\/?>/)
    .map((line) => clean(line))
    .filter(Boolean)
    .join('\n')
}

export function parseSubjectList(html: string): SubjectListItem[] {
  const subjects: SubjectListItem[] = []
  const tableMatch = html.match(/<table class="basic_grid"[^>]*>([\s\S]*?)<\/table>/)
  if (!tableMatch) return subjects

  const rows = [...tableMatch[1].matchAll(/<tr>([\s\S]*?)<\/tr>/g)]

  for (const row of rows) {
    const cells = [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)]
    if (cells.length < 7) continue

    const code = clean(cells[0][1])
    if (!code || !/^\d+$/.test(code)) continue // skip header row

    const nameHtml = cells[1][1]
    const nameMatch = nameHtml.match(/^([\s\S]*?)\s*\(([^)]+)\)\s*$/)
    const rawName = clean(nameHtml)

    let name: string
    let abbreviation: string
    if (nameMatch) {
      name = clean(nameMatch[1])
      abbreviation = clean(nameMatch[2])
    } else {
      const parenMatch = rawName.match(/^(.*?)\s*\(([^)]+)\)$/)
      if (parenMatch) {
        name = parenMatch[1].trim()
        abbreviation = parenMatch[2].trim()
      } else {
        name = rawName
        abbreviation = ''
      }
    }

    const semesterRaw = clean(cells[2][1])
    const completionType = clean(cells[3][1])
    const credits = parseInt(clean(cells[4][1]), 10) || 0
    const subjectType = clean(cells[5][1])

    const maisIdMatch = cells[6][1].match(/predmetId\.value=(\d+)/)
    const maisId = maisIdMatch ? maisIdMatch[1] : ''

    let semester: string
    if (semesterRaw.includes('ZS') && semesterRaw.includes('LS')) semester = 'ZS_LS'
    else if (semesterRaw.includes('WT') && semesterRaw.includes('ST')) semester = 'ZS_LS'
    else if (semesterRaw.includes('ZS') || semesterRaw.includes('WT')) semester = 'ZS'
    else if (semesterRaw.includes('LS') || semesterRaw.includes('ST')) semester = 'LS'
    else semester = semesterRaw

    subjects.push({
      code,
      name,
      abbreviation,
      semester,
      completionType,
      credits,
      subjectType,
      maisId,
    })
  }

  return subjects
}

export function parseSubjectDetail(html: string, lang: 'sk' | 'en'): SubjectDetail | null {
  const tableMatch = html.match(/<table class="Page_1">([\s\S]*?)<\/table>/)
  if (!tableMatch) return null

  const table = tableMatch[1]

  const allContent = table

  const codeMatch = allContent.match(
    lang === 'sk' ? /<b>Kód predmetu:<\/b>\s*([\d]+)/ : /<b>Course Number:<\/b>\s*([\d]+)/,
  )
  const nameMatch = allContent.match(
    lang === 'sk'
      ? /<b>Názov predmetu:<\/b>\s*(.*?)<\/td>/s
      : /<b>Course Name:<\/b>\s*(.*?)<\/td>/s,
  )

  const code = codeMatch ? clean(codeMatch[1]) : ''
  const name = nameMatch ? clean(nameMatch[1]) : ''

  const teachingFormLabel = lang === 'sk' ? 'Forma výučby' : 'Course Type'
  const teachingForm = extractAfterLabel(allContent, teachingFormLabel)

  const weeklyLabel =
    lang === 'sk'
      ? 'Denná forma štúdia \\(hodiny za týždeň\\)'
      : 'Full-time study \\(hours per week\\)'
  const weeklyMatch = allContent.match(new RegExp(`<b>${weeklyLabel}:</b>\\s*([^<]+)`))
  const weeklyHours = weeklyMatch ? clean(weeklyMatch[1]) : ''

  const semesterLabel =
    lang === 'sk'
      ? 'Externá forma štúdia \\(hodiny za semester\\)'
      : 'Part-time study \\(hours per semester\\)'
  const semesterMatch = allContent.match(new RegExp(`<b>${semesterLabel}:</b>\\s*([^<]+)`))
  const semesterHours = semesterMatch ? clean(semesterMatch[1]) : ''

  const methodLabel = lang === 'sk' ? 'Metóda štúdia' : 'Study Method'
  const studyMethod = extractAfterLabel(allContent, methodLabel)

  const creditsLabel = lang === 'sk' ? 'Počet kreditov' : 'Number of credits'
  const creditsMatch = allContent.match(new RegExp(`<b>${creditsLabel}:</b>\\s*(\\d+)`))
  const credits = creditsMatch ? parseInt(creditsMatch[1], 10) : 0

  const recSemLabel = lang === 'sk' ? 'Odporúčaný semester štúdia' : 'Recommended semester of study'
  const recSemMatch = allContent.match(new RegExp(`<b>${recSemLabel}:\\s*</b>([^<]+)`))
  const recommendedSemester = recSemMatch ? clean(recSemMatch[1]) : ''

  const degreeLevelLabel = lang === 'sk' ? 'Stupeň štúdia' : 'Level of study'
  const degreeLevelMatch = allContent.match(new RegExp(`<b>${degreeLevelLabel}:</b>\\s*([^<]*)`))
  const degreeLevel = degreeLevelMatch ? clean(degreeLevelMatch[1]) : ''

  const studyPrograms: StudyProgram[] = []
  const programRows = [
    ...allContent.matchAll(
      /<td colspan="\d+" class="middleLeft">([\s\S]*?)<\/td>\s*<td colspan="\d+" class="middleMiddle">([\s\S]*?)<\/td>\s*<td colspan="\d+" class="middleMiddle[^"]*">([\s\S]*?)<\/td>\s*<td colspan="\d+" class="middleRight[^"]*">([\s\S]*?)<\/td>/g,
    ),
  ]
  for (const row of programRows) {
    const recSem = clean(row[1])
    const deg = clean(row[3])
    const method = clean(row[4])
    if (
      recSem.includes('semester') ||
      recSem.includes('Odporúčaný') ||
      recSem.includes('Recommended')
    )
      continue

    const progNames = row[2]
      .split(/<br\s*\/?>/)
      .map((p) => clean(p))
      .filter(Boolean)

    for (const prog of progNames) {
      studyPrograms.push({
        recommendedSemester: recSem,
        program: prog,
        degree: deg,
        method,
      })
    }
  }

  const prereqLabel = lang === 'sk' ? 'Podmieňujúce predmety' : 'Prerequisites'
  const prerequisites = extractAfterLabel(allContent, prereqLabel)

  const condLabel =
    lang === 'sk' ? 'Podmienky na absolvovanie predmetu' : 'Course completion requirements'
  const condMatch = allContent.match(
    new RegExp(
      `<b>${condLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:?</b>:?<br/>(.*?)</td>`,
      's',
    ),
  )
  const completionConditions = condMatch
    ? condMatch[1]
        .split(/<br\s*\/?>/)
        .map((l) => clean(l))
        .filter(Boolean)
        .join('\n')
    : ''

  const outcomesLabel = lang === 'sk' ? 'Výsledky vzdelávania' : 'Learning outcomes'
  const learningOutcomes = extractMultilineAfterLabel(allContent, outcomesLabel)

  const outlineLabel = lang === 'sk' ? 'Stručná osnova predmetu' : 'Brief course content'
  const courseOutline = extractMultilineAfterLabel(allContent, outlineLabel)

  const litLabel = lang === 'sk' ? 'Odporúčaná literatúra' : 'Recommended literature'
  const recommendedLiterature = extractMultilineAfterLabel(allContent, litLabel)

  const langLabel =
    lang === 'sk'
      ? 'Jazyk, ktorého znalosť je potrebná na absolvovanie predmetu'
      : 'Language of instruction'
  const langMatch = allContent.match(
    new RegExp(`<b>${langLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:?</b>\\s*([^<]+)`),
  )
  const language = langMatch ? clean(langMatch[1]) : ''

  const notesLabel = lang === 'sk' ? 'Poznámky' : 'Notes'
  const notesMatch = allContent.match(
    new RegExp(`<b>${notesLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:?</b>\\s*(.*?)</td>`, 's'),
  )
  const notes = notesMatch ? clean(notesMatch[1]) : ''

  const gradedLabel =
    lang === 'sk' ? 'Celkový počet hodnotených študentov' : 'Total number of graded students'
  const gradedMatch = allContent.match(
    new RegExp(`${gradedLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:\\s*(\\d+)`),
  )
  const totalGradedStudents = gradedMatch ? parseInt(gradedMatch[1], 10) : 0

  const gradeDistribution: Record<string, string> = {
    A: '0%',
    B: '0%',
    C: '0%',
    D: '0%',
    E: '0%',
    FX: '0%',
  }
  const gradeRowMatch = allContent.match(
    /<td colspan="\d+" class="col_7_1">\s*&nbsp;\s*<\/td>\s*((?:<td colspan="\d+" class="col_7_3">[\s\S]*?<\/td>\s*)+)<td colspan="\d+" class="col_7_2">&nbsp;<\/td>/,
  )
  if (gradeRowMatch) {
    const percentages = [...gradeRowMatch[1].matchAll(/<td[^>]*>([^<]*)<\/td>/g)].map((m) =>
      clean(m[1]),
    )
    const keys = ['A', 'B', 'C', 'D', 'E', 'FX']
    for (let i = 0; i < Math.min(percentages.length, keys.length); i++) {
      gradeDistribution[keys[i]] = percentages[i] || '0%'
    }
  }

  const teachersLabel = lang === 'sk' ? 'Zabezpečuje' : 'Ensures'
  const teachersMatch = allContent.match(
    new RegExp(`<b>${teachersLabel}:?</b><br/>(.*?)</td>`, 's'),
  )
  const teachers = teachersMatch
    ? teachersMatch[1]
        .split(/<br\s*\/?>/)
        .map((t) => clean(t))
        .filter(Boolean)
    : []

  const modifiedLabel = lang === 'sk' ? 'Dátum poslednej zmeny' : 'Date of last change'
  const modifiedMatch = allContent.match(
    new RegExp(`<b>${modifiedLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:?</b>\\s*([^<]+)`),
  )
  const lastModified = modifiedMatch ? clean(modifiedMatch[1]) : ''

  return {
    code,
    name,
    teachingForm,
    weeklyHours,
    semesterHours,
    studyMethod,
    credits,
    recommendedSemester,
    degreeLevel,
    studyPrograms,
    prerequisites,
    completionConditions,
    learningOutcomes,
    courseOutline,
    recommendedLiterature,
    notes,
    language,
    totalGradedStudents,
    gradeDistribution,
    teachers,
    lastModified,
  }
}

export function parseStudyProgramPage(html: string): ProgramPageSubject[] {
  const subjects: ProgramPageSubject[] = []

  const tableMatches = [...html.matchAll(/<table class="basic_grid"[^>]*>([\s\S]*?)<\/table>/g)]
  if (!tableMatches.length) return subjects

  for (const tableMatch of tableMatches) {
    const rows = [...tableMatch[1].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)]

    for (const row of rows) {
      const cells = [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)]
      if (cells.length < 8) continue

      const period = clean(cells[0][1])
      const yearMatch = period.match(/(\d+)(?:\.\s*rok|(?:st|nd|rd|th)\s+year)/)
      if (!yearMatch) continue // skip header rows

      const year = yearMatch[1]

      let semester = ''
      if (period.includes('ZS') || period.includes('WT')) semester = 'ZS'
      else if (period.includes('LS') || period.includes('ST')) semester = 'LS'

      const code = clean(cells[1][1])
      if (!code || !/^\d+$/.test(code)) continue

      const nameHtml = cells[2][1]
      const rawName = clean(nameHtml)
      let name: string
      let abbreviation: string
      const parenMatch = rawName.match(/^(.*?)\s*\(([^)]+)\)$/)
      if (parenMatch) {
        name = parenMatch[1].trim()
        abbreviation = parenMatch[2].trim()
      } else {
        name = rawName
        abbreviation = ''
      }

      const completionType = clean(cells[3][1])

      const credits = parseInt(clean(cells[4][1]), 10) || 0

      const subjectType = clean(cells[5][1])

      const profileSubjectType = cells.length > 6 ? clean(cells[6][1]) : ''

      const detailCell = cells[cells.length - 1][1]
      const maisIdMatch = detailCell.match(/predmetId\.value=(\d+)/)
      const maisIdMatch2 = detailCell.match(/predmetId=(\d+)/)
      const maisId = maisIdMatch?.[1] || maisIdMatch2?.[1] || ''

      if (maisId) {
        subjects.push({
          code,
          name,
          abbreviation,
          year,
          semester,
          completionType,
          credits,
          subjectType,
          profileSubjectType,
          maisId,
        })
      }
    }
  }

  return subjects
}
