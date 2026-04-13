import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

/**
 * Scans all subjects' teacherNames and matches them against contacts.
 * For each match, assigns the contact as a teacher on the subject
 * and assigns the subject to the contact's subjects list.
 */
export async function POST(request: NextRequest) {
  const payload = await getPayload({ config: configPromise })

  // Auth check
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

  const log: string[] = []

  try {
    // Fetch all contacts
    const allContacts = await payload.find({
      collection: 'contacts',
      limit: 0,
      pagination: false,
    })

    // Build lookup: lastName → contact (skip locked contacts)
    const contactsByLastName = new Map<string, (typeof allContacts.docs)[number][]>()
    let lockedCount = 0
    for (const c of allContacts.docs) {
      if (c.locked) {
        lockedCount++
        continue
      }
      const ln = (c.lastName || '').trim().toLowerCase()
      if (!ln) continue
      if (!contactsByLastName.has(ln)) contactsByLastName.set(ln, [])
      contactsByLastName.get(ln)!.push(c)
    }
    log.push(`Loaded ${allContacts.docs.length} contacts (${lockedCount} locked, skipped)`)

    // Fetch all subjects that have teacherNames
    const allSubjects = await payload.find({
      collection: 'subjects',
      limit: 0,
      pagination: false,
      locale: 'sk',
    })
    log.push(`Loaded ${allSubjects.docs.length} subjects`)

    const titleRegex =
      /(prof\.|doc\.|Ing\.|Mgr\.|RNDr\.|PhD\.|CSc\.|DrSc\.|PaedDr\.|JUDr\.|MUDr\.|PhDr\.)\s*/gi

    // Track assignments
    const subjectTeachersMap = new Map<number, Set<number>>() // subject → contact IDs
    const contactSubjectsMap = new Map<number, Set<number>>() // contact → subject IDs
    let matchCount = 0

    for (const subject of allSubjects.docs) {
      const teacherNames = (subject.teacherNames as string) || ''
      if (!teacherNames.trim()) continue

      const names = teacherNames.split('\n').filter((n) => n.trim())

      for (const name of names) {
        const [mainPart] = name.split(',')
        const stripped = mainPart.replace(titleRegex, '').trim()
        const parts = stripped.split(/\s+/)
        const lastName = parts[parts.length - 1]?.toLowerCase()
        if (!lastName) continue

        const matches = contactsByLastName.get(lastName)
        if (!matches || matches.length === 0) continue

        // If multiple contacts share the same last name, try to match first name too
        let contact = matches[0]
        if (matches.length > 1 && parts.length >= 2) {
          const firstName = parts[parts.length - 2]?.toLowerCase()
          const exactMatch = matches.find(
            (c) => (c.firstName || '').toLowerCase() === firstName,
          )
          if (exactMatch) contact = exactMatch
        }

        // Track subject → contact
        if (!subjectTeachersMap.has(subject.id)) subjectTeachersMap.set(subject.id, new Set())
        subjectTeachersMap.get(subject.id)!.add(contact.id)

        // Track contact → subject
        if (!contactSubjectsMap.has(contact.id)) contactSubjectsMap.set(contact.id, new Set())
        contactSubjectsMap.get(contact.id)!.add(subject.id)

        matchCount++
      }
    }

    log.push(`Found ${matchCount} teacher-subject matches`)

    // Update subjects with teacher assignments
    let subjectUpdates = 0
    for (const [subjectId, contactIds] of subjectTeachersMap) {
      const subject = allSubjects.docs.find((s) => s.id === subjectId)
      if (!subject || subject.locked) continue

      const existingTeacherIds = Array.isArray(subject.teachers)
        ? (subject.teachers as { id: number }[]).map((t) =>
            typeof t === 'number' ? t : t.id,
          )
        : []
      const mergedIds = [...new Set([...existingTeacherIds, ...contactIds])]

      if (mergedIds.length !== existingTeacherIds.length) {
        await payload.update({
          collection: 'subjects',
          id: subjectId,
          data: { teachers: mergedIds },
        })
        subjectUpdates++
      }
    }
    log.push(`Updated teachers on ${subjectUpdates} subjects`)

    // Update contacts with subject assignments
    let contactUpdates = 0
    for (const [contactId, subjectIds] of contactSubjectsMap) {
      const contact = allContacts.docs.find((c) => c.id === contactId)
      if (!contact) continue

      const existingSubjectIds = Array.isArray(contact.subjects)
        ? (contact.subjects as { id: number }[]).map((s) =>
            typeof s === 'number' ? s : s.id,
          )
        : []
      const mergedIds = [...new Set([...existingSubjectIds, ...subjectIds])]

      if (mergedIds.length !== existingSubjectIds.length) {
        await payload.update({
          collection: 'contacts',
          id: contactId,
          data: { subjects: mergedIds },
        })
        contactUpdates++
      }
    }
    log.push(`Updated subjects on ${contactUpdates} contacts`)

    log.push(`\nDone!`)

    return NextResponse.json({
      success: true,
      matchCount,
      subjectUpdates,
      contactUpdates,
      log,
    })
  } catch (err) {
    log.push(`Fatal error: ${err instanceof Error ? err.message : 'Unknown'}`)
    return NextResponse.json({ success: false, error: String(err), log }, { status: 500 })
  }
}
