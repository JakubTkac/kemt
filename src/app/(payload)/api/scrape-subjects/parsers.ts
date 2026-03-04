/**
 * Parsers for MAIS portal HTML responses.
 * Extracts subject list data and subject detail data.
 */

// ─── Types ───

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

// ─── Helpers ───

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

/**
 * Extract text after a bold label in HTML content.
 * e.g. `<b>Forma výučby:</b> Seminár` → "Seminár"
 */
function extractAfterLabel(html: string, label: string): string {
  const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const re = new RegExp(`<b>${escaped}:?</b>\\s*(.+?)(?=<b>|<br/>\\s*<b>|$)`, 's')
  const m = html.match(re)
  if (!m) return ''
  // The captured content may have <br/> tags, replace them with newlines
  return clean(m[1])
}

/**
 * Extract multi-line text after a bold label (split by <br/>).
 */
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

// ─── List Parser ───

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

    // Extract maisId from onclick
    const maisIdMatch = cells[6][1].match(/predmetId\.value=(\d+)/)
    const maisId = maisIdMatch ? maisIdMatch[1] : ''

    // Normalize semester
    let semester: string
    if (semesterRaw.includes('ZS') && semesterRaw.includes('LS')) semester = 'ZS_LS'
    else if (semesterRaw.includes('WT') && semesterRaw.includes('ST')) semester = 'ZS_LS'
    else if (semesterRaw.includes('ZS') || semesterRaw.includes('WT')) semester = 'ZS'
    else if (semesterRaw.includes('LS') || semesterRaw.includes('ST')) semester = 'LS'
    else semester = semesterRaw

    subjects.push({ code, name, abbreviation, semester, completionType, credits, subjectType, maisId })
  }

  return subjects
}

// ─── Detail Parser ───

export function parseSubjectDetail(html: string, lang: 'sk' | 'en'): SubjectDetail | null {
  const tableMatch = html.match(/<table class="Page_1">([\s\S]*?)<\/table>/)
  if (!tableMatch) return null

  const table = tableMatch[1]

  // Extract all row contents for easier searching
  const allContent = table

  // Code and name
  const codeMatch = allContent.match(
    lang === 'sk'
      ? /<b>Kód predmetu:<\/b>\s*([\d]+)/
      : /<b>Course Number:<\/b>\s*([\d]+)/,
  )
  const nameMatch = allContent.match(
    lang === 'sk'
      ? /<b>Názov predmetu:<\/b>\s*(.*?)<\/td>/s
      : /<b>Course Name:<\/b>\s*(.*?)<\/td>/s,
  )

  const code = codeMatch ? clean(codeMatch[1]) : ''
  const name = nameMatch ? clean(nameMatch[1]) : ''

  // Teaching form
  const teachingFormLabel = lang === 'sk' ? 'Forma výučby' : 'Course Type'
  const teachingForm = extractAfterLabel(allContent, teachingFormLabel)

  // Weekly hours
  const weeklyLabel = lang === 'sk' ? 'Denná forma štúdia \\(hodiny za týždeň\\)' : 'Full-time study \\(hours per week\\)'
  const weeklyMatch = allContent.match(new RegExp(`<b>${weeklyLabel}:</b>\\s*([^<]+)`))
  const weeklyHours = weeklyMatch ? clean(weeklyMatch[1]) : ''

  // Semester hours
  const semesterLabel = lang === 'sk' ? 'Externá forma štúdia \\(hodiny za semester\\)' : 'Part-time study \\(hours per semester\\)'
  const semesterMatch = allContent.match(new RegExp(`<b>${semesterLabel}:</b>\\s*([^<]+)`))
  const semesterHours = semesterMatch ? clean(semesterMatch[1]) : ''

  // Study method
  const methodLabel = lang === 'sk' ? 'Metóda štúdia' : 'Study Method'
  const studyMethod = extractAfterLabel(allContent, methodLabel)

  // Credits
  const creditsLabel = lang === 'sk' ? 'Počet kreditov' : 'Number of credits'
  const creditsMatch = allContent.match(new RegExp(`<b>${creditsLabel}:</b>\\s*(\\d+)`))
  const credits = creditsMatch ? parseInt(creditsMatch[1], 10) : 0

  // Recommended semester
  const recSemLabel = lang === 'sk' ? 'Odporúčaný semester štúdia' : 'Recommended semester of study'
  const recSemMatch = allContent.match(new RegExp(`<b>${recSemLabel}:\\s*</b>([^<]+)`))
  const recommendedSemester = recSemMatch ? clean(recSemMatch[1]) : ''

  // Degree level
  const degreeLevelLabel = lang === 'sk' ? 'Stupeň štúdia' : 'Level of study'
  const degreeLevelMatch = allContent.match(
    new RegExp(`<b>${degreeLevelLabel}:</b>\\s*([^<]*)`),
  )
  const degreeLevel = degreeLevelMatch ? clean(degreeLevelMatch[1]) : ''

  // Study programs table (rows with middleLeft class)
  const studyPrograms: StudyProgram[] = []
  const programRows = [...allContent.matchAll(
    /<td colspan="\d+" class="middleLeft">([\s\S]*?)<\/td>\s*<td colspan="\d+" class="middleMiddle">([\s\S]*?)<\/td>\s*<td colspan="\d+" class="middleMiddle[^"]*">([\s\S]*?)<\/td>\s*<td colspan="\d+" class="middleRight[^"]*">([\s\S]*?)<\/td>/g,
  )]
  // Skip header row (which contains non-data text like "Odporúčaný semester")
  for (const row of programRows) {
    const recSem = clean(row[1])
    const deg = clean(row[3])
    const method = clean(row[4])
    // Skip header rows
    if (
      recSem.includes('semester') || recSem.includes('Odporúčaný') ||
      recSem.includes('Recommended')
    ) continue

    // The program cell may contain multiple programs separated by <br/> tags.
    // Split by <br/> BEFORE clean() to avoid concatenating them into one string.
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

  // Prerequisites
  const prereqLabel = lang === 'sk' ? 'Podmieňujúce predmety' : 'Prerequisites'
  const prerequisites = extractAfterLabel(allContent, prereqLabel)

  // Completion conditions - extract the full cell
  const condLabel = lang === 'sk' ? 'Podmienky na absolvovanie predmetu' : 'Course completion requirements'
  const condMatch = allContent.match(
    new RegExp(`<b>${condLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:?</b>:?<br/>(.*?)</td>`, 's'),
  )
  const completionConditions = condMatch
    ? condMatch[1]
        .split(/<br\s*\/?>/)
        .map((l) => clean(l))
        .filter(Boolean)
        .join('\n')
    : ''

  // Learning outcomes
  const outcomesLabel = lang === 'sk' ? 'Výsledky vzdelávania' : 'Learning outcomes'
  const learningOutcomes = extractMultilineAfterLabel(allContent, outcomesLabel)

  // Course outline
  const outlineLabel = lang === 'sk' ? 'Stručná osnova predmetu' : 'Brief course content'
  const courseOutline = extractMultilineAfterLabel(allContent, outlineLabel)

  // Literature
  const litLabel = lang === 'sk' ? 'Odporúčaná literatúra' : 'Recommended literature'
  const recommendedLiterature = extractMultilineAfterLabel(allContent, litLabel)

  // Language
  const langLabel = lang === 'sk'
    ? 'Jazyk, ktorého znalosť je potrebná na absolvovanie predmetu'
    : 'Language of instruction'
  const langMatch = allContent.match(
    new RegExp(`<b>${langLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:?</b>\\s*([^<]+)`),
  )
  const language = langMatch ? clean(langMatch[1]) : ''

  // Notes
  const notesLabel = lang === 'sk' ? 'Poznámky' : 'Notes'
  const notesMatch = allContent.match(
    new RegExp(`<b>${notesLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:?</b>\\s*(.*?)</td>`, 's'),
  )
  const notes = notesMatch ? clean(notesMatch[1]) : ''

  // Grade distribution
  const gradedLabel = lang === 'sk' ? 'Celkový počet hodnotených študentov' : 'Total number of graded students'
  const gradedMatch = allContent.match(new RegExp(`${gradedLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}:\\s*(\\d+)`))
  const totalGradedStudents = gradedMatch ? parseInt(gradedMatch[1], 10) : 0

  // Extract grade percentages from the grade table rows
  const gradeDistribution: Record<string, string> = {
    A: '0%', B: '0%', C: '0%', D: '0%', E: '0%', FX: '0%',
  }
  const gradeRowMatch = allContent.match(
    /<td colspan="\d+" class="col_7_1">\s*&nbsp;\s*<\/td>\s*((?:<td colspan="\d+" class="col_7_3">[\s\S]*?<\/td>\s*)+)<td colspan="\d+" class="col_7_2">&nbsp;<\/td>/,
  )
  if (gradeRowMatch) {
    const percentages = [...gradeRowMatch[1].matchAll(/<td[^>]*>([^<]*)<\/td>/g)]
      .map((m) => clean(m[1]))
    const keys = ['A', 'B', 'C', 'D', 'E', 'FX']
    for (let i = 0; i < Math.min(percentages.length, keys.length); i++) {
      gradeDistribution[keys[i]] = percentages[i] || '0%'
    }
  }

  // Teachers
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

  // Last modified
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

// ─── Study Programme Page Parser ───

/**
 * Parse the MAIS study programme page (studijneProgramy.mais).
 * Extracts subjects with their recommended year, semester, type, etc.
 *
 * The page has tables grouped by period ("1. rok ZS", "1. rok LS", etc.)
 * Each table row has: #, Kód, Názov, Ukončenie, Kredity, Typ, Profilový predmet, Rozsah výučby, Detail
 */
export function parseStudyProgramPage(html: string): ProgramPageSubject[] {
  const subjects: ProgramPageSubject[] = []

  // Find all table rows in basic_grid tables
  const tableMatches = [...html.matchAll(/<table class="basic_grid"[^>]*>([\s\S]*?)<\/table>/g)]
  if (!tableMatches.length) return subjects

  for (const tableMatch of tableMatches) {
    const rows = [...tableMatch[1].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)]

    for (const row of rows) {
      const cells = [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)]
      if (cells.length < 8) continue

      // Column 0: period (e.g. "1. rok ZS" or "1st year WT")
      const period = clean(cells[0][1])
      // Extract year number from period (SK: "1. rok", EN: "1st year")
      const yearMatch = period.match(/(\d+)(?:\.\s*rok|(?:st|nd|rd|th)\s+year)/)
      if (!yearMatch) continue // skip header rows

      const year = yearMatch[1]

      // Extract semester from period
      let semester = ''
      if (period.includes('ZS') || period.includes('WT')) semester = 'ZS'
      else if (period.includes('LS') || period.includes('ST')) semester = 'LS'

      // Column 1: code
      const code = clean(cells[1][1])
      if (!code || !/^\d+$/.test(code)) continue

      // Column 2: name (may have abbreviation in parentheses)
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

      // Column 3: completion type
      const completionType = clean(cells[3][1])

      // Column 4: credits
      const credits = parseInt(clean(cells[4][1]), 10) || 0

      // Column 5: subject type (P, PV, V, etc.)
      const subjectType = clean(cells[5][1])

      // Column 6: profile subject type (PP, DPP, or empty)
      const profileSubjectType = cells.length > 6 ? clean(cells[6][1]) : ''

      // Column 8 (last): detail link - extract maisId
      const detailCell = cells[cells.length - 1][1]
      const maisIdMatch = detailCell.match(/predmetId\.value=(\d+)/)
      // Also try href-based patterns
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
