import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import {
  parseSubjectList,
  parseSubjectDetail,
  parseStudyProgramPage,
  type SubjectListItem,
} from './parsers'

const MAIS_URL = 'https://maisportal.tuke.sk/portal'

// ─── MAIS HTTP Client ───

interface MaisSession {
  cookie: string
}

async function fetchListPage(
  facultyId: string,
  departmentId: string,
  academicYearId: string,
  lang: 'sk' | 'en',
): Promise<{ html: string; session: MaisSession }> {
  const semLabels = lang === 'sk' ? ['ZS', 'LS'] : ['WT', 'ST']
  const langParam = lang === 'en' ? '?lang=en' : ''

  const body = new URLSearchParams({
    akcia: 'zobraz_predmety',
    searchRadio: 'search_z',
    zvolenaFakultaId: facultyId,
    zvolenePracoviskoId: departmentId,
    zvolenyAkademickyRokId: academicYearId,
    'obdobiaARKSCheckItems[0].selected': 'true',
    '_obdobiaARKSCheckItems[0].selected': 'on',
    'obdobiaARKSCheckItems[0].label': semLabels[0],
    'obdobiaARKSCheckItems[0].value': 'SEMESTER.ZIMNY',
    'obdobiaARKSCheckItems[1].selected': 'true',
    '_obdobiaARKSCheckItems[1].selected': 'on',
    'obdobiaARKSCheckItems[1].label': semLabels[1],
    'obdobiaARKSCheckItems[1].value': 'SEMESTER.LETNY',
    fakultaObdobia: facultyId,
    akademickyRokObdobia: academicYearId,
    kod: '',
    skratka: '',
    nazov: '',
  })

  const res = await fetch(`${MAIS_URL}/predmetyStudia.mais${langParam}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
    redirect: 'manual',
  })

  const cookie = res.headers.get('set-cookie')?.split(';')[0] || ''
  const html = await res.text()

  return { html, session: { cookie } }
}

async function fetchDetailPage(
  maisId: string,
  session: MaisSession,
  lang: 'sk' | 'en' = 'sk',
): Promise<string> {
  const langParam = lang === 'en' ? '?lang=en' : ''

  const postRes = await fetch(`${MAIS_URL}/tlacPredmetuOSP.mais${langParam}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Cookie: session.cookie,
    },
    body: `predmetId=${maisId}`,
    redirect: 'manual',
  })

  if (postRes.status === 302) {
    const reportRes = await fetch(`${MAIS_URL}/report.htm${langParam}`, {
      headers: { Cookie: session.cookie },
    })
    return reportRes.text()
  }

  return postRes.text()
}

async function fetchProgrammePage(
  facultyId: string,
  academicYearId: string,
  programId: string,
  session: MaisSession,
  lang: 'sk' | 'en' = 'sk',
): Promise<string> {
  const langParam = lang === 'en' ? '?lang=en' : ''

  const body = new URLSearchParams({
    akcia: 'zobraz_studijny_program',
    zvolenaFakultaId: facultyId,
    zvolenyARKSId: academicYearId,
    zvolenaFormaStudia: '',
    zvolenyStupenStudia: '',
    zvolenyStudijnyProgramStudiaId: programId,
  })

  const res = await fetch(`${MAIS_URL}/studijneProgramy.mais${langParam}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Cookie: session.cookie,
    },
    body: body.toString(),
  })

  return res.text()
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// ─── Enum Helpers ───

type PayloadInstance = Awaited<ReturnType<typeof getPayload>>

async function findOrCreateCompletionType(
  payload: PayloadInstance,
  skTitle: string,
  enTitle: string,
): Promise<number> {
  const slug = slugify(skTitle)

  const existing = await payload.find({
    collection: 'completion-types',
    where: { value: { equals: slug } },
    limit: 1,
  })

  if (existing.docs.length > 0) return existing.docs[0].id

  const created = await payload.create({
    collection: 'completion-types',
    data: { title: skTitle, value: slug },
    locale: 'sk',
  })

  if (enTitle) {
    await payload.update({
      collection: 'completion-types',
      id: created.id,
      data: { title: enTitle },
      locale: 'en',
    })
  }

  return created.id
}

async function findOrCreateSubjectType(
  payload: PayloadInstance,
  skTitle: string,
  enTitle: string,
  value: string,
): Promise<number> {
  const existing = await payload.find({
    collection: 'subject-types',
    where: { value: { equals: value } },
    limit: 1,
  })

  if (existing.docs.length > 0) return existing.docs[0].id

  const created = await payload.create({
    collection: 'subject-types',
    data: { title: skTitle, value },
    locale: 'sk',
  })

  if (enTitle) {
    await payload.update({
      collection: 'subject-types',
      id: created.id,
      data: { title: enTitle },
      locale: 'en',
    })
  }

  return created.id
}

/**
 * Strip metadata suffix from MAIS program names.
 * e.g. "Počítačové siete (PS_Bc_D_sk)" → "Počítačové siete"
 */
function cleanProgramName(raw: string): string {
  return raw.replace(/\s*\([A-Za-z0-9_]+\)\s*$/, '').trim()
}

/**
 * Extract the program code from parentheses, without the language suffix.
 * e.g. "Počítačové siete (PS_Bc_D_sk)" → "PS_Bc_D"
 * e.g. "Informatika (INF_Dok_D_3en)" → "INF_Dok_D"
 */
function extractProgramCode(raw: string): string {
  const m = raw.match(/\(([A-Za-z0-9_]+)\)\s*$/)
  if (!m) return ''
  // Strip trailing language suffix like _sk, _en, _3en, _2sk, etc.
  return m[1].replace(/_\d*(?:sk|en)$/, '')
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

async function findOrCreateStudyProgram(
  payload: PayloadInstance,
  value: string,
  skName: string,
  enName: string,
): Promise<number> {
  const existing = await payload.find({
    collection: 'study-programs',
    where: { value: { equals: value } },
    limit: 1,
  })

  if (existing.docs.length > 0) {
    // Update EN title if it was previously missing
    if (enName) {
      await payload.update({
        collection: 'study-programs',
        id: existing.docs[0].id,
        data: { title: enName, slug: slugify(enName) },
        locale: 'en',
      })
    }
    return existing.docs[0].id
  }

  const created = await payload.create({
    collection: 'study-programs',
    data: { title: skName, value, slug: slugify(skName) },
    locale: 'sk',
  })

  if (enName) {
    await payload.update({
      collection: 'study-programs',
      id: created.id,
      data: { title: enName, slug: slugify(enName) },
      locale: 'en',
    })
  }

  return created.id
}

const obligationTypeLabels: Record<string, { sk: string; en: string }> = {
  P: { sk: 'Povinný', en: 'Compulsory' },
  PV: { sk: 'Povinne voliteľný', en: 'Compulsory-elective' },
  V: { sk: 'Voliteľný', en: 'Elective' },
}

async function findOrCreateObligationType(
  payload: PayloadInstance,
  value: string,
): Promise<number> {
  const existing = await payload.find({
    collection: 'obligation-types',
    where: { value: { equals: value } },
    limit: 1,
  })

  if (existing.docs.length > 0) return existing.docs[0].id

  const labels = obligationTypeLabels[value] || { sk: value, en: value }

  const created = await payload.create({
    collection: 'obligation-types',
    data: { title: labels.sk, value },
    locale: 'sk',
  })

  await payload.update({
    collection: 'obligation-types',
    id: created.id,
    data: { title: labels.en },
    locale: 'en',
  })

  return created.id
}

/**
 * Format a contact's name as "titlesBeforeName firstName lastName, titlesAfterName"
 */
function formatContactName(contact: Record<string, unknown>): string {
  const before = (contact.titlesBeforeName as string) || ''
  const first = (contact.firstName as string) || ''
  const last = (contact.lastName as string) || ''
  const after = (contact.titlesAfterName as string) || ''

  let name = [before, first, last].filter(Boolean).join(' ')
  if (after) name += `, ${after}`
  return name
}

async function findContactsByNames(
  payload: PayloadInstance,
  teacherNames: string[],
): Promise<{ contactIds: number[]; formattedNames: string[] }> {
  const contactIds: number[] = []
  const formattedNames: string[] = []

  for (const name of teacherNames) {
    // Split on comma to separate "titles firstName lastName" from after-titles like "CSc."
    const [mainPart] = name.split(',')
    // Strip all known title prefixes (without ^ anchor so all occurrences are removed)
    const stripped = mainPart
      .replace(/(prof\.|doc\.|Ing\.|Mgr\.|RNDr\.|PhD\.|CSc\.|DrSc\.|PaedDr\.|JUDr\.|MUDr\.|PhDr\.)\s*/gi, '')
      .trim()
    const parts = stripped.split(/\s+/)
    const lastName = parts[parts.length - 1]
    if (!lastName) {
      formattedNames.push(name)
      continue
    }

    const result = await payload.find({
      collection: 'contacts',
      where: { lastName: { equals: lastName } },
      limit: 1,
    })

    if (result.docs.length > 0) {
      const contact = result.docs[0] as unknown as Record<string, unknown>
      contactIds.push(result.docs[0].id)
      formattedNames.push(formatContactName(contact))
    } else {
      formattedNames.push(name)
    }
  }

  return { contactIds, formattedNames }
}

// ─── Main Scraper ───

export async function POST(request: NextRequest) {
  const payload = await getPayload({ config: configPromise })

  // Check cookie-based auth (admin session)
  const cookieHeader = request.headers.get('cookie')
  if (!cookieHeader) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const headers = new Headers()
    headers.set('cookie', cookieHeader)
    const { user } = await payload.auth({ headers })
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Read MAIS settings from global
  const maisSettings = await payload.findGlobal({ slug: 'mais-settings' })

  const facultyId = (maisSettings.facultyId as string) || ''
  const departmentId = (maisSettings.departmentId as string) || ''
  const academicYearId = (maisSettings.academicYearId as string) || ''
  const bachelorProgramId = (maisSettings.bachelorProgramId as string) || ''
  const masterProgramId = (maisSettings.masterProgramId as string) || ''
  const doctorateProgramId = (maisSettings.doctorateProgramId as string) || ''

  if (!facultyId || !departmentId || !academicYearId) {
    return NextResponse.json(
      {
        success: false,
        error:
          'MAIS settings are not configured. Please set Faculty ID, Department ID, and Academic Year ID in MAIS Settings.',
        log: [
          'ERROR: MAIS settings are missing. Go to MAIS Settings in the admin panel and fill in all fields.',
        ],
      },
      { status: 400 },
    )
  }

  const log: string[] = []

  try {
    // ─── Step 1: Fetch subject lists (SK and EN) ───
    log.push('Fetching SK subject list...')
    const { html: skListHtml, session: skSession } = await fetchListPage(
      facultyId,
      departmentId,
      academicYearId,
      'sk',
    )
    const skList = parseSubjectList(skListHtml)
    log.push(`Found ${skList.length} subjects (SK)`)

    log.push('Fetching EN subject list...')
    const { html: enListHtml, session: enSession } = await fetchListPage(
      facultyId,
      departmentId,
      academicYearId,
      'en',
    )
    const enList = parseSubjectList(enListHtml)
    log.push(`Found ${enList.length} subjects (EN)`)

    // Build lookup maps by maisId
    const skMap = new Map<string, SubjectListItem>()
    for (const s of skList) skMap.set(s.maisId, s)
    const enMap = new Map<string, SubjectListItem>()
    for (const s of enList) enMap.set(s.maisId, s)

    // Merge all unique maisIds
    const allMaisIds = [...new Set([...skMap.keys(), ...enMap.keys()])]
    log.push(`Total unique subjects: ${allMaisIds.length}`)

    // ─── Step 2: Create/find enum values ───
    log.push('Processing enum values...')

    const completionTypeCache = new Map<string, number>()
    const subjectTypeCache = new Map<string, number>()

    for (const maisId of allMaisIds) {
      const sk = skMap.get(maisId)
      const en = enMap.get(maisId)

      if (sk && !completionTypeCache.has(sk.completionType)) {
        const id = await findOrCreateCompletionType(
          payload,
          sk.completionType,
          en?.completionType || '',
        )
        completionTypeCache.set(sk.completionType, id)
      }

      if (sk && !subjectTypeCache.has(sk.subjectType)) {
        const id = await findOrCreateSubjectType(
          payload,
          sk.subjectType,
          en?.subjectType || '',
          sk.subjectType,
        )
        subjectTypeCache.set(sk.subjectType, id)
      }
    }

    log.push(
      `Completion types: ${completionTypeCache.size}, Subject types: ${subjectTypeCache.size}`,
    )

    // ─── Step 3: Fetch details and upsert subjects ───
    let processed = 0
    let errors = 0

    // Cache for study programs (by base code → id)
    const studyProgramCache = new Map<string, number>()
    const programsWithEn = new Set<string>()

    // Track contact → subject assignments for reverse linking
    const contactSubjectsMap = new Map<number, Set<number>>()

    // Cache for obligation types
    const obligationTypeCache = new Map<string, number>()

    for (const maisId of allMaisIds) {
      const skItem = skMap.get(maisId)
      const enItem = enMap.get(maisId)
      if (!skItem) continue

      try {
        // Fetch SK detail
        await delay(150)
        const skDetailHtml = await fetchDetailPage(maisId, skSession, 'sk')
        const skDetail = parseSubjectDetail(skDetailHtml, 'sk')

        // Fetch EN detail
        await delay(150)
        const enDetailHtml = await fetchDetailPage(maisId, enSession, 'en')
        const enDetail = parseSubjectDetail(enDetailHtml, 'en')

        // Find matching contacts for teachers
        const rawTeacherNames = skDetail?.teachers || []
        const { contactIds: teacherIds, formattedNames: teacherNames } =
          await findContactsByNames(payload, rawTeacherNames)

        // Determine degree level
        let degreeLevel = ''
        const dl = skDetail?.degreeLevel || ''
        if (dl.includes('1') || dl.includes('Bachelor') || dl.includes('Bakalár'))
          degreeLevel = '1'
        else if (dl.includes('2') || dl.includes('Master') || dl.includes('Inžinier'))
          degreeLevel = '2'
        else if (dl.includes('3') || dl.includes('Doctor') || dl.includes('Doktor'))
          degreeLevel = '3'
        if (!degreeLevel && skDetail?.studyPrograms?.length) {
          const d = skDetail.studyPrograms[0].degree
          if (d.includes('1')) degreeLevel = '1'
          else if (d.includes('2')) degreeLevel = '2'
          else if (d.includes('3')) degreeLevel = '3'
        }

        // Find/create study programs and collect IDs
        const studyProgramIds: number[] = []
        if (skDetail?.studyPrograms?.length) {
          const seenCodes = new Set<string>()
          for (let i = 0; i < skDetail.studyPrograms.length; i++) {
            const skProg = skDetail.studyPrograms[i]
            if (!skProg.program) continue

            const code = extractProgramCode(skProg.program)
            if (!code || seenCodes.has(code)) continue
            seenCodes.add(code)

            // Try to find EN name from raw EN HTML by searching for the program code
            let enName = ''
            const fullCodeMatch = skProg.program.match(/\(([A-Za-z0-9_]+)\)\s*$/)
            if (fullCodeMatch && enDetailHtml) {
              const escaped = fullCodeMatch[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
              const htmlMatch = enDetailHtml.match(
                new RegExp(`([A-Za-z\u00C0-\u024F][^<>]{0,120}\\(${escaped}\\))`),
              )
              if (htmlMatch) {
                enName = htmlMatch[1]
                  .replace(/&amp;/g, '&')
                  .replace(/&nbsp;/g, ' ')
                  .replace(/\s+/g, ' ')
                  .trim()
              }
            }

            if (enName) programsWithEn.add(code)

            const cleanSkName = cleanProgramName(skProg.program)
            const cleanEnName = enName ? cleanProgramName(enName) : ''
            const valueSlug = slugify(cleanSkName)
            if (!studyProgramCache.has(code)) {
              const id = await findOrCreateStudyProgram(payload, valueSlug, cleanSkName, cleanEnName)
              studyProgramCache.set(code, id)
            } else if (cleanEnName) {
              const existingId = studyProgramCache.get(code)!
              await payload.update({
                collection: 'study-programs',
                id: existingId,
                data: { title: cleanEnName, slug: slugify(cleanEnName) },
                locale: 'en',
              })
              programsWithEn.add(code)
            }

            const progId = studyProgramCache.get(code)!
            if (!studyProgramIds.includes(progId)) {
              studyProgramIds.push(progId)
            }
          }
        }

        // Check if subject already exists
        const existing = await payload.find({
          collection: 'subjects',
          where: { code: { equals: skItem.code } },
          limit: 1,
          locale: 'sk',
        })

        // Skip locked subjects
        if (existing.docs.length > 0 && existing.docs[0].locked) {
          log.push(`[LOCKED] ${skItem.code} - ${skItem.name} (skipped)`)
          processed++
          continue
        }

        const completionTypeId = completionTypeCache.get(skItem.completionType)
        const subjectTypeId = subjectTypeCache.get(skItem.subjectType)

        const baseData = {
          code: skItem.code,
          abbreviation: skItem.abbreviation,
          name: skItem.name,
          slug: slugify(skItem.name),
          generateSlug: false,
          semester: skItem.semester as 'ZS' | 'LS' | 'ZS_LS',
          credits: skItem.credits,
          completionType: completionTypeId || undefined,
          subjectType: subjectTypeId || undefined,
          degreeLevel: (degreeLevel as '1' | '2' | '3') || undefined,
          maisId,
          lastScrapedAt: new Date().toISOString(),
          lastModifiedMais: skDetail?.lastModified || '',
          teachingForm: skDetail?.teachingForm || '',
          weeklyHours: skDetail?.weeklyHours || '',
          semesterHours: skDetail?.semesterHours || '',
          studyMethod: skDetail?.studyMethod || '',
          language: skDetail?.language || '',
          teachers: teacherIds.length > 0 ? teacherIds : undefined,
          teacherNames: teacherNames.join('\n'),
          studyPrograms: studyProgramIds.length > 0 ? studyProgramIds : undefined,
          learningOutcomes: skDetail?.learningOutcomes || '',
          courseOutline: skDetail?.courseOutline || '',
          prerequisites: skDetail?.prerequisites || '',
          completionConditions: skDetail?.completionConditions || '',
          recommendedLiterature: skDetail?.recommendedLiterature || '',
          notes: skDetail?.notes || '',
          totalGradedStudents: skDetail?.totalGradedStudents || 0,
          gradeDistribution: skDetail?.gradeDistribution || undefined,
        }

        let subjectId: number

        if (existing.docs.length > 0) {
          const updated = await payload.update({
            collection: 'subjects',
            id: existing.docs[0].id,
            data: baseData,
            locale: 'sk',
          })
          subjectId = updated.id
        } else {
          const created = await payload.create({
            collection: 'subjects',
            data: baseData,
            locale: 'sk',
          })
          subjectId = created.id
        }

        // Update EN locale
        if (enItem || enDetail) {
          const enData: Record<string, unknown> = {}
          if (enItem?.name) enData.name = enItem.name
          enData.slug = slugify(enItem?.name || skItem.name)
          enData.generateSlug = false
          if (enDetail) {
            if (enDetail.teachingForm) enData.teachingForm = enDetail.teachingForm
            if (enDetail.studyMethod) enData.studyMethod = enDetail.studyMethod
            if (enDetail.language) enData.language = enDetail.language
            if (enDetail.learningOutcomes) enData.learningOutcomes = enDetail.learningOutcomes
            if (enDetail.courseOutline) enData.courseOutline = enDetail.courseOutline
            if (enDetail.prerequisites) enData.prerequisites = enDetail.prerequisites
            if (enDetail.completionConditions)
              enData.completionConditions = enDetail.completionConditions
            if (enDetail.notes) enData.notes = enDetail.notes
          }

          if (Object.keys(enData).length > 0) {
            await payload.update({
              collection: 'subjects',
              id: subjectId,
              data: enData,
              locale: 'en',
            })
          }
        }

        // Track contact → subject for reverse linking
        for (const cId of teacherIds) {
          if (!contactSubjectsMap.has(cId)) contactSubjectsMap.set(cId, new Set())
          contactSubjectsMap.get(cId)!.add(subjectId)
        }

        processed++
        log.push(`[${processed}/${allMaisIds.length}] ${skItem.code} - ${skItem.name}`)
      } catch (err) {
        errors++
        log.push(
          `ERROR: ${skItem.code} - ${err instanceof Error ? err.message : 'Unknown error'}`,
        )
      }
    }

    log.push(`\nStudy programs created/found: ${studyProgramCache.size}`)

    // ─── Step 4: Fix study programs still missing EN translations ───
    const programsMissingEn = [...studyProgramCache.entries()].filter(
      ([code]) => !programsWithEn.has(code),
    )

    if (programsMissingEn.length > 0) {
      log.push(
        `\nFixing ${programsMissingEn.length} study programs missing EN translations...`,
      )

      // Create a fresh EN session for reliability
      const { session: freshEnSession } = await fetchListPage(
        facultyId,
        departmentId,
        academicYearId,
        'en',
      )

      for (const [code, progId] of programsMissingEn) {
        try {
          // Find a subject linked to this study program
          const linked = await payload.find({
            collection: 'subjects',
            where: { studyPrograms: { equals: progId } },
            limit: 1,
            locale: 'sk',
          })

          if (!linked.docs.length) {
            log.push(`  No linked subject for code ${code}`)
            continue
          }

          const subjectMaisId = (linked.docs[0] as unknown as Record<string, unknown>)
            .maisId as string
          if (!subjectMaisId) continue

          // Get SK title from DB to find the full code in parentheses
          const progDoc = await payload.findByID({
            collection: 'study-programs',
            id: progId,
            locale: 'sk',
          })
          const skTitle = (progDoc.title as string) || ''
          const codeInParens = skTitle.match(/\(([A-Za-z0-9_]+)\)\s*$/)
          if (!codeInParens) {
            log.push(`  No code in SK title: ${skTitle}`)
            continue
          }

          // Fetch EN detail page with fresh session
          await delay(200)
          const enHtml = await fetchDetailPage(subjectMaisId, freshEnSession, 'en')

          // Also try without lang param in case ?lang=en causes issues
          let enName = ''
          const escaped = codeInParens[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
          const htmlMatch = enHtml.match(
            new RegExp(`([A-Za-z\u00C0-\u024F][^<>]{0,120}\\(${escaped}\\))`),
          )

          if (htmlMatch) {
            enName = htmlMatch[1]
              .replace(/&amp;/g, '&')
              .replace(/&nbsp;/g, ' ')
              .replace(/\s+/g, ' ')
              .trim()
          }

          if (!enName) {
            // Try without ?lang=en
            await delay(200)
            const enHtml2 = await fetchDetailPage(
              subjectMaisId,
              freshEnSession,
            )
            const htmlMatch2 = enHtml2.match(
              new RegExp(
                `([A-Za-z\u00C0-\u024F][^<>]{0,120}\\(${escaped}\\))`,
              ),
            )
            if (htmlMatch2) {
              enName = htmlMatch2[1]
                .replace(/&amp;/g, '&')
                .replace(/&nbsp;/g, ' ')
                .replace(/\s+/g, ' ')
                .trim()
            }
          }

          if (enName) {
            await payload.update({
              collection: 'study-programs',
              id: progId,
              data: {
                title: enName,
                slug: slugify(cleanProgramName(enName)),
              },
              locale: 'en',
            })
            log.push(`  EN fixed: ${skTitle} → ${enName}`)
          } else {
            log.push(`  EN not found for: ${skTitle}`)
            log.push(
              `    HTML preview: ${enHtml.substring(0, 300).replace(/\s+/g, ' ')}`,
            )
          }
        } catch (err) {
          log.push(
            `  Error fixing ${code}: ${err instanceof Error ? err.message : 'Unknown'}`,
          )
        }
      }
    }

    // ─── Step 5: Scrape study programme pages for year info + missing subjects ───
    const programIds = [
      { id: bachelorProgramId, label: 'Bachelor', degree: '1' as const },
      { id: masterProgramId, label: 'Master', degree: '2' as const },
      { id: doctorateProgramId, label: 'Doctorate', degree: '3' as const },
    ].filter((p) => p.id)

    if (programIds.length > 0) {
      log.push(`\n--- Step 5: Scraping study programme pages ---`)

      // Collect all programme subjects with year info
      const yearMap = new Map<string, string>() // code → year

      for (const prog of programIds) {
        try {
          log.push(`Fetching ${prog.label} programme page (SK)...`)
          await delay(300)
          const skProgHtml = await fetchProgrammePage(
            facultyId,
            academicYearId,
            prog.id,
            skSession,
            'sk',
          )
          const skProgSubjects = parseStudyProgramPage(skProgHtml)
          log.push(`  Found ${skProgSubjects.length} subjects in ${prog.label} SK programme`)

          if (skProgSubjects.length === 0) {
            log.push(`  No subjects found in HTML (${skProgHtml.length} chars)`)
          }

          // Fetch EN version for English names
          await delay(300)
          const enProgHtml = await fetchProgrammePage(
            facultyId,
            academicYearId,
            prog.id,
            enSession,
            'en',
          )
          const enProgSubjects = parseStudyProgramPage(enProgHtml)
          log.push(`  Found ${enProgSubjects.length} subjects in ${prog.label} EN programme`)

          // Build EN name lookup by code
          const enNameByCode = new Map<string, string>()
          for (const enSub of enProgSubjects) {
            enNameByCode.set(enSub.code, enSub.name)
          }

          // Process each subject from this programme
          let newSubjects = 0
          let updatedSubjects = 0

          for (const progSub of skProgSubjects) {
            // Store the year (use the lowest year if subject appears in multiple)
            const existingYear = yearMap.get(progSub.code)
            if (!existingYear || parseInt(progSub.year) < parseInt(existingYear)) {
              yearMap.set(progSub.code, progSub.year)
            }

            // Check if subject already exists in DB
            const existing = await payload.find({
              collection: 'subjects',
              where: { code: { equals: progSub.code } },
              limit: 1,
              locale: 'sk',
            })

            if (existing.docs.length > 0) {
              // Skip locked subjects
              if (existing.docs[0].locked) continue

              // Subject exists — update recommendedYear, obligationType, profileSubjectType
              const doc = existing.docs[0] as unknown as Record<string, unknown>
              const updateData: Record<string, unknown> = {}

              const newYear = progSub.year as '1' | '2' | '3' | '4'
              if (newYear && !doc.recommendedYear) {
                updateData.recommendedYear = newYear
              }

              const oTypeValue = ['P', 'PV', 'V'].includes(progSub.subjectType)
                ? progSub.subjectType : undefined
              if (oTypeValue && !doc.obligationType) {
                if (!obligationTypeCache.has(oTypeValue)) {
                  const oId = await findOrCreateObligationType(payload, oTypeValue)
                  obligationTypeCache.set(oTypeValue, oId)
                }
                updateData.obligationType = obligationTypeCache.get(oTypeValue)
              }

              const pType = ['PP', 'DPP'].includes(progSub.profileSubjectType)
                ? progSub.profileSubjectType : undefined
              if (pType && !doc.profileSubjectType) {
                updateData.profileSubjectType = pType
              }

              if (Object.keys(updateData).length > 0) {
                await payload.update({
                  collection: 'subjects',
                  id: existing.docs[0].id,
                  data: updateData,
                  locale: 'sk',
                })
                updatedSubjects++
              }
            } else {
              // Subject doesn't exist — fetch details and create it
              try {
                log.push(`  New subject: ${progSub.code} - ${progSub.name} (fetching details...)`)
                await delay(200)
                const detailHtml = await fetchDetailPage(progSub.maisId, skSession, 'sk')
                const detail = parseSubjectDetail(detailHtml, 'sk')

                await delay(200)
                const enDetailHtml = await fetchDetailPage(progSub.maisId, enSession, 'en')
                const enDetail = parseSubjectDetail(enDetailHtml, 'en')

                // Find/create enum values
                if (progSub.completionType && !completionTypeCache.has(progSub.completionType)) {
                  const id = await findOrCreateCompletionType(
                    payload,
                    progSub.completionType,
                    '',
                  )
                  completionTypeCache.set(progSub.completionType, id)
                }
                const completionTypeId = completionTypeCache.get(progSub.completionType)

                // obligationType is now a relationship — look up or create
                let obligationTypeId: number | undefined
                const oTypeVal = ['P', 'PV', 'V'].includes(progSub.subjectType)
                  ? progSub.subjectType : undefined
                if (oTypeVal) {
                  if (!obligationTypeCache.has(oTypeVal)) {
                    const oId = await findOrCreateObligationType(payload, oTypeVal)
                    obligationTypeCache.set(oTypeVal, oId)
                  }
                  obligationTypeId = obligationTypeCache.get(oTypeVal)
                }
                const profileSubjectType = ['PP', 'DPP'].includes(progSub.profileSubjectType)
                  ? progSub.profileSubjectType as 'PP' | 'DPP'
                  : undefined

                // Find teachers
                const rawTeacherNames = detail?.teachers || []
                const { contactIds: teacherIds, formattedNames: teacherNames } =
                  await findContactsByNames(payload, rawTeacherNames)

                // Determine degree level
                let degreeLevel: string = prog.degree
                if (detail?.degreeLevel) {
                  const dl = detail.degreeLevel
                  if (dl.includes('1') || dl.includes('Bakalár')) degreeLevel = '1'
                  else if (dl.includes('2') || dl.includes('Inžinier')) degreeLevel = '2'
                  else if (dl.includes('3') || dl.includes('Doktor')) degreeLevel = '3'
                }

                // Find/create study programs from detail page
                const studyProgramIds: number[] = []
                if (detail?.studyPrograms?.length) {
                  const seenCodes = new Set<string>()
                  for (const sp of detail.studyPrograms) {
                    if (!sp.program) continue
                    const spCode = extractProgramCode(sp.program)
                    if (!spCode || seenCodes.has(spCode)) continue
                    seenCodes.add(spCode)

                    const cleanSk = cleanProgramName(sp.program)
                    const spValueSlug = slugify(cleanSk)
                    if (!studyProgramCache.has(spCode)) {
                      const spId = await findOrCreateStudyProgram(
                        payload, spValueSlug, cleanSk, '',
                      )
                      studyProgramCache.set(spCode, spId)
                    }
                    const spId = studyProgramCache.get(spCode)!
                    if (!studyProgramIds.includes(spId)) {
                      studyProgramIds.push(spId)
                    }
                  }
                }

                const baseData = {
                  code: progSub.code,
                  abbreviation: progSub.abbreviation,
                  name: progSub.name,
                  slug: slugify(progSub.name),
                  generateSlug: false,
                  semester: (progSub.semester || 'ZS') as 'ZS' | 'LS' | 'ZS_LS',
                  credits: progSub.credits,
                  completionType: completionTypeId || undefined,
                  obligationType: obligationTypeId || undefined,
                  profileSubjectType: profileSubjectType || undefined,
                  degreeLevel: (degreeLevel as '1' | '2' | '3') || undefined,
                  recommendedYear: (progSub.year as '1' | '2' | '3' | '4') || undefined,
                  maisId: progSub.maisId,
                  lastScrapedAt: new Date().toISOString(),
                  lastModifiedMais: detail?.lastModified || '',
                  teachingForm: detail?.teachingForm || '',
                  weeklyHours: detail?.weeklyHours || '',
                  semesterHours: detail?.semesterHours || '',
                  studyMethod: detail?.studyMethod || '',
                  language: detail?.language || '',
                  teachers: teacherIds.length > 0 ? teacherIds : undefined,
                  teacherNames: teacherNames.join('\n'),
                  studyPrograms: studyProgramIds.length > 0 ? studyProgramIds : undefined,
                  learningOutcomes: detail?.learningOutcomes || '',
                  courseOutline: detail?.courseOutline || '',
                  prerequisites: detail?.prerequisites || '',
                  completionConditions: detail?.completionConditions || '',
                  recommendedLiterature: detail?.recommendedLiterature || '',
                  notes: detail?.notes || '',
                  totalGradedStudents: detail?.totalGradedStudents || 0,
                  gradeDistribution: detail?.gradeDistribution || undefined,
                }

                // Create subject — handle localized 'required' validation error
                // Payload may throw because EN locale name is missing, but the row
                // IS persisted. Extract the ID from the error data and continue.
                let createdId: number | undefined
                try {
                  const created = await payload.create({
                    collection: 'subjects',
                    data: baseData,
                    locale: 'sk',
                  })
                  createdId = created.id
                } catch (createErr: unknown) {
                  // Check if the row was actually created despite the validation error
                  const errData = (createErr as Record<string, unknown>).data as
                    | Record<string, unknown>
                    | undefined
                  if (errData?.id && typeof errData.id === 'number') {
                    createdId = errData.id
                  } else {
                    throw createErr // Re-throw if it's a real error
                  }
                }

                // Update EN locale
                const enName = enNameByCode.get(progSub.code)
                const enData: Record<string, unknown> = {}
                if (enName) enData.name = enName
                // If no EN name from programme page, use SK name as fallback
                if (!enData.name) enData.name = progSub.name
                enData.slug = slugify((enName || progSub.name) as string)
                enData.generateSlug = false
                if (enDetail) {
                  if (enDetail.teachingForm) enData.teachingForm = enDetail.teachingForm
                  if (enDetail.studyMethod) enData.studyMethod = enDetail.studyMethod
                  if (enDetail.language) enData.language = enDetail.language
                  if (enDetail.learningOutcomes) enData.learningOutcomes = enDetail.learningOutcomes
                  if (enDetail.courseOutline) enData.courseOutline = enDetail.courseOutline
                  if (enDetail.prerequisites) enData.prerequisites = enDetail.prerequisites
                  if (enDetail.completionConditions)
                    enData.completionConditions = enDetail.completionConditions
                  if (enDetail.notes) enData.notes = enDetail.notes
                }
                if (Object.keys(enData).length > 0) {
                  await payload.update({
                    collection: 'subjects',
                    id: createdId,
                    data: enData,
                    locale: 'en',
                  })
                }

                // Track contact → subject for reverse linking
                if (createdId) {
                  for (const cId of teacherIds) {
                    if (!contactSubjectsMap.has(cId)) contactSubjectsMap.set(cId, new Set())
                    contactSubjectsMap.get(cId)!.add(createdId)
                  }
                }

                newSubjects++
                processed++
                log.push(`    Created: ${progSub.code} - ${progSub.name}`)
              } catch (err: unknown) {
                errors++
                const msg = err instanceof Error ? err.message : 'Unknown'
                log.push(`    Error creating ${progSub.code}: ${msg}`)
              }
            }
          }

          log.push(
            `  ${prog.label}: ${updatedSubjects} updated with year, ${newSubjects} new subjects created`,
          )
        } catch (err) {
          log.push(
            `  Error fetching ${prog.label} programme: ${err instanceof Error ? err.message : 'Unknown'}`,
          )
        }
      }

      // Now update recommendedYear for all subjects we know about
      log.push(`\nUpdating recommendedYear for ${yearMap.size} subjects...`)
      let yearUpdates = 0
      for (const [code, year] of yearMap) {
        try {
          const existing = await payload.find({
            collection: 'subjects',
            where: { code: { equals: code } },
            limit: 1,
            locale: 'sk',
          })
          if (existing.docs.length > 0) {
            const currentYear = (existing.docs[0] as unknown as Record<string, unknown>)
              .recommendedYear as string | undefined
            if (currentYear !== year) {
              await payload.update({
                collection: 'subjects',
                id: existing.docs[0].id,
                data: { recommendedYear: year as '1' | '2' | '3' | '4' },
                locale: 'sk',
              })
              yearUpdates++
            }
          }
        } catch {
          // Skip silently
        }
      }
      log.push(`Updated recommendedYear on ${yearUpdates} subjects`)
    } else {
      log.push(
        '\nSkipping study programme scraping (no bachelor/master programme IDs configured)',
      )
    }

    // ─── Step 6: Assign subjects to contacts (reverse linking) ───
    if (contactSubjectsMap.size > 0) {
      log.push(`\n--- Step 6: Assigning subjects to ${contactSubjectsMap.size} contacts ---`)
      let contactUpdates = 0

      for (const [contactId, subjectIds] of contactSubjectsMap) {
        try {
          const contact = await payload.findByID({
            collection: 'contacts',
            id: contactId,
          })

          // Skip locked contacts
          if (contact.locked) continue

          // Merge with existing subjects
          const existingSubjectIds = Array.isArray(contact.subjects)
            ? (contact.subjects as { id: number }[]).map((s) =>
                typeof s === 'number' ? s : s.id,
              )
            : []
          const mergedIds = [...new Set([...existingSubjectIds, ...subjectIds])]

          await payload.update({
            collection: 'contacts',
            id: contactId,
            data: { subjects: mergedIds },
          })
          contactUpdates++
        } catch {
          // Skip silently
        }
      }

      log.push(`Updated subjects on ${contactUpdates} contacts`)
    }

    log.push(`\nDone! Processed: ${processed}, Errors: ${errors}`)

    return NextResponse.json({
      success: true,
      processed,
      errors,
      total: allMaisIds.length,
      log,
    })
  } catch (err) {
    log.push(`Fatal error: ${err instanceof Error ? err.message : 'Unknown'}`)
    return NextResponse.json({ success: false, error: String(err), log }, { status: 500 })
  }
}
