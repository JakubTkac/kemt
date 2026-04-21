import { NextRequest, NextResponse } from 'next/server'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import configPromise from '@payload-config'
import { toSlug } from '@/utilities/toSlug'

// ─── Types ───

interface ScrapedContact {
  titlesBeforeName: string
  firstName: string
  lastName: string
  titlesAfterName: string
  subtitle?: string
  email?: string
  phone?: string
  office?: string
  photoUrl?: string
  orcid?: string
  publons?: string
  wos?: string
  scopus?: string
  categories: string[] // category slugs: management, profesori, docenti, asistenti, phd
  detailUrl?: string
}

// ─── Category definitions ───

const CATEGORIES: Record<string, { sk: string; en: string }> = {
  management: { sk: 'Vedenie katedry', en: 'Department Management' },
  profesori: { sk: 'Profesori', en: 'Professors' },
  docenti: { sk: 'Docenti', en: 'Associate Professors' },
  asistenti: { sk: 'Asistenti', en: 'Assistants' },
  phd: { sk: 'Doktorandi', en: 'PhD Students' },
}

const LISTING_PAGES: { url: string; category: string }[] = [
  { url: 'https://kps.fei.tuke.sk/personal_taxonomia/management/', category: 'management' },
  { url: 'https://kps.fei.tuke.sk/personal_taxonomia/profesori/', category: 'profesori' },
  { url: 'https://kps.fei.tuke.sk/personal_taxonomia/docenti/', category: 'docenti' },
  { url: 'https://kps.fei.tuke.sk/personal_taxonomia/asistenti/', category: 'asistenti' },
  { url: 'https://kps.fei.tuke.sk/personal_taxonomia/phd/', category: 'phd' },
]

// ─── HTML Parsing Helpers ───

function decodeEntities(html: string): string {
  return html
    .replace(/&#038;/g, '&')
    .replace(/&#8211;/g, '–')
    .replace(/&#8217;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, '').trim()
}

/**
 * Parse a name like "<span>doc. Ing.</span> <span>Matúš Pleva</span><span>, PhD.</span>"
 * into { titlesBeforeName, firstName, lastName, titlesAfterName }
 */
function parseName(nameHtml: string): {
  titlesBeforeName: string
  firstName: string
  lastName: string
  titlesAfterName: string
} {
  // Extract spans
  const spanRegex = /<span[^>]*>(.*?)<\/span>/gs
  const spans: string[] = []
  let m: RegExpExecArray | null
  while ((m = spanRegex.exec(nameHtml)) !== null) {
    spans.push(decodeEntities(m[1].trim()))
  }

  if (spans.length >= 3) {
    // Pattern: [titlesBefore] [firstName lastName] [, titlesAfter]
    const titlesBeforeName = spans[0] || ''
    const namePart = spans[1] || ''
    let titlesAfterName = spans[2] || ''

    // titlesAfterName usually starts with ", " — strip it
    titlesAfterName = titlesAfterName.replace(/^,\s*/, '')

    // Split namePart into firstName and lastName
    const nameParts = namePart.split(/\s+/)
    const firstName = nameParts.slice(0, -1).join(' ')
    const lastName = nameParts[nameParts.length - 1] || ''

    return { titlesBeforeName, firstName, lastName, titlesAfterName }
  }

  if (spans.length === 2) {
    // Pattern: [titlesBefore] [firstName lastName] or [firstName lastName] [, titlesAfter]
    const first = spans[0]
    const second = spans[1]

    if (second.startsWith(',')) {
      // [firstName lastName] [, titlesAfter]
      const nameParts = first.split(/\s+/)
      const firstName = nameParts.slice(0, -1).join(' ')
      const lastName = nameParts[nameParts.length - 1] || ''
      return { titlesBeforeName: '', firstName, lastName, titlesAfterName: second.replace(/^,\s*/, '') }
    }
    // [titlesBefore] [firstName lastName]
    const nameParts = second.split(/\s+/)
    const firstName = nameParts.slice(0, -1).join(' ')
    const lastName = nameParts[nameParts.length - 1] || ''
    return { titlesBeforeName: first, firstName, lastName, titlesAfterName: '' }
  }

  // Fallback: parse the whole text
  const text = stripTags(nameHtml)
  const parts = text.split(/\s+/)
  return { titlesBeforeName: '', firstName: parts[0] || '', lastName: parts[parts.length - 1] || '', titlesAfterName: '' }
}

/**
 * Parse the management listing page.
 * Management contacts don't have links to detail pages.
 * Structure: each contact is in a div with id="post-XXX"
 */
function parseManagementPage(html: string): ScrapedContact[] {
  const contacts: ScrapedContact[] = []

  // Match each post div — management uses div with id="post-XXX"
  const postRegex = /<div[^>]*id="post-\d+"[^>]*>([\s\S]*?)(?=<div[^>]*id="post-\d+"|<\/section>)/g
  let match: RegExpExecArray | null

  while ((match = postRegex.exec(html)) !== null) {
    const block = match[1]
    const contact = parseContactBlock(block, 'management')
    if (contact) {
      // Management gets subtitle from h4
      contacts.push(contact)
    }
  }

  // Also handle the first contact which may be in a different section (the head of department)
  // The first one uses a different structure - check if first person was found
  if (contacts.length === 0 || !contacts.find((c) => c.subtitle?.includes('Vedúci'))) {
    // Try to find the first card in its own section
    const firstSectionRegex =
      /<section[^>]*col-lg-12[^>]*>([\s\S]*?)<\/section>/
    const firstMatch = firstSectionRegex.exec(html)
    if (firstMatch) {
      const contact = parseContactBlock(firstMatch[1], 'management')
      if (contact && !contacts.find((c) => c.lastName === contact.lastName && c.firstName === contact.firstName)) {
        contacts.unshift(contact)
      }
    }
  }

  return contacts
}

/**
 * Parse a listing page (profesori, docenti, asistenti, phd).
 * These have links to detail pages and academic profile IDs inline.
 */
function parseListingPage(html: string, category: string): ScrapedContact[] {
  const contacts: ScrapedContact[] = []

  // Each contact is in a <div> whose class attribute contains, in any order,
  // `justify-content-center`, `mb-5`, `mt-5`, `row`. The KPS theme sometimes
  // adds flexbox utility classes in front (`align-content-center
  // align-items-start d-flex flex-row flex-wrap ...`), so we can't match a
  // fixed class string — use lookaheads to require all four tokens.
  const rowRegex =
    /<div\s+class="(?=[^"]*\bjustify-content-center\b)(?=[^"]*\bmb-5\b)(?=[^"]*\bmt-5\b)(?=[^"]*\brow\b)[^"]*">([\s\S]*?)(?=<hr|<\/section>)/g
  let match: RegExpExecArray | null

  while ((match = rowRegex.exec(html)) !== null) {
    const block = match[1]
    const contact = parseListingContactBlock(block, category)
    if (contact) {
      contacts.push(contact)
    }
  }

  return contacts
}

/**
 * Parse a single management contact card block
 */
function parseContactBlock(block: string, category: string): ScrapedContact | null {
  // Extract name from h3
  const h3Regex = /<h3[^>]*>([\s\S]*?)<\/h3>/
  const h3Match = h3Regex.exec(block)
  if (!h3Match) return null

  const nameHtml = h3Match[1]
  const { titlesBeforeName, firstName, lastName, titlesAfterName } = parseName(nameHtml)
  if (!firstName && !lastName) return null

  // Extract subtitle from h4 inside h3 or after h3
  let subtitle: string | undefined
  const h4Regex = /<h4[^>]*>([\s\S]*?)<\/h4>/
  const h4Match = h4Regex.exec(block)
  if (h4Match) {
    subtitle = stripTags(h4Match[1]).trim() || undefined
  }

  // Extract photo URL
  let photoUrl: string | undefined
  const imgRegex = /<img[^>]*src="([^"]+)"[^>]*>/
  const imgMatch = imgRegex.exec(block)
  if (imgMatch) {
    photoUrl = imgMatch[1]
  }

  // Extract email
  let email: string | undefined
  const emailRegex = /href='mailto:([^']+)'/
  const emailMatch = emailRegex.exec(block)
  if (emailMatch) {
    email = decodeEntities(emailMatch[1])
  }

  // Extract phone
  let phone: string | undefined
  const phoneRegex = /<i[^>]*fa-address-book[^>]*><\/i>\s*(?:<[^>]+>)*\s*(?:<span[^>]*>)?([\+\d\s,]+)/
  const phoneMatch = phoneRegex.exec(block)
  if (phoneMatch) {
    phone = phoneMatch[1].trim()
  }

  // Extract office
  let office: string | undefined
  const officeRegex = /<i[^>]*fa-location-arrow[^>]*><\/i>\s*(?:<[^>]+>)*\s*(?:<span[^>]*>)?([^<]+)/
  const officeMatch = officeRegex.exec(block)
  if (officeMatch) {
    office = officeMatch[1].trim()
  }

  return {
    titlesBeforeName,
    firstName,
    lastName,
    titlesAfterName,
    subtitle,
    email,
    phone,
    office,
    photoUrl,
    categories: [category],
  }
}

/**
 * Parse a single listing contact block (profesori, docenti, asistenti, phd)
 */
function parseListingContactBlock(block: string, category: string): ScrapedContact | null {
  // Extract name and detail URL from h3 > a
  const h3Regex = /<h3[^>]*>([\s\S]*?)<\/h3>/
  const h3Match = h3Regex.exec(block)
  if (!h3Match) return null

  const nameSection = h3Match[1]

  // Check for detail link
  let detailUrl: string | undefined
  const linkRegex = /<a href="([^"]+)">/
  const linkMatch = linkRegex.exec(nameSection)
  if (linkMatch) {
    detailUrl = linkMatch[1]
  }

  const { titlesBeforeName, firstName, lastName, titlesAfterName } = parseName(nameSection)
  if (!firstName && !lastName) return null

  // Extract photo URL
  let photoUrl: string | undefined
  const imgRegex = /<img[^>]*src="([^"]+)"[^>]*>/
  const imgMatch = imgRegex.exec(block)
  if (imgMatch) {
    photoUrl = imgMatch[1]
  }

  // Extract email
  let email: string | undefined
  const emailRegex = /href='mailto:([^']+)'/
  const emailMatch = emailRegex.exec(block)
  if (emailMatch) {
    email = decodeEntities(emailMatch[1])
  }

  // Extract phone (from div with title="phone")
  let phone: string | undefined
  const phoneDivRegex = /<div[^>]*title="phone"[^>]*>[\s\S]*?<span[^>]*title="phone"[^>]*>([^<]+)/
  const phoneMatch = phoneDivRegex.exec(block)
  if (phoneMatch) {
    phone = phoneMatch[1].trim()
  }
  if (!phone) {
    // Fallback: icon-based
    const phoneIconRegex = /<i[^>]*fa-address-book[^>]*><\/i>\s*(?:<[^>]+>)*\s*(?:<span[^>]*>)?([\+\d\s,]+)/
    const phoneIconMatch = phoneIconRegex.exec(block)
    if (phoneIconMatch) {
      phone = phoneIconMatch[1].trim()
    }
  }

  // Extract office (from div with title="address")
  let office: string | undefined
  const officeDivRegex = /<div[^>]*title="address"[^>]*>[\s\S]*?<span[^>]*>([^<]+)/
  const officeMatch = officeDivRegex.exec(block)
  if (officeMatch) {
    office = officeMatch[1].trim()
  }
  if (!office) {
    const officeIconRegex = /<i[^>]*fa-location-arrow[^>]*><\/i>\s*(?:<[^>]+>)*\s*(?:<span[^>]*>)?([^<]+)/
    const officeIconMatch = officeIconRegex.exec(block)
    if (officeIconMatch) {
      office = officeIconMatch[1].trim()
    }
  }

  // Extract ORCID
  let orcid: string | undefined
  const orcidRegex = /<div[^>]*title="orcid"[^>]*>[\s\S]*?href='([^']+)'/
  const orcidMatch = orcidRegex.exec(block)
  if (orcidMatch) {
    // Extract just the ID from URL like https://orcid.org/0000-0002-4252-0640
    const orcidUrl = orcidMatch[1]
    const idMatch = orcidUrl.match(/orcid\.org\/(.+)/)
    orcid = idMatch ? idMatch[1] : orcidUrl
  }

  // Extract Publons
  let publons: string | undefined
  const publonsRegex = /<div[^>]*title="publon"[^>]*>[\s\S]*?href='([^']+)'/
  const publonsMatch = publonsRegex.exec(block)
  if (publonsMatch) {
    const publonsUrl = publonsMatch[1]
    const idMatch = publonsUrl.match(/researcher\/(.+?)\/?\s*$/)
    publons = idMatch ? idMatch[1] : publonsUrl
  }

  // Extract WoS (plain text, no link)
  let wos: string | undefined
  const wosRegex = /<div[^>]*title="wos"[^>]*>[\s\S]*?<\/img>\s*([\w-]+)/
  const wosMatch = wosRegex.exec(block)
  if (wosMatch) {
    wos = wosMatch[1].trim()
  }
  if (!wos) {
    // Fallback: WoS text after the image
    const wosRegex2 = /<div[^>]*title="wos"[^>]*>[\s\S]*?\/>\s*\n?\s*([\w-]+)/
    const wosMatch2 = wosRegex2.exec(block)
    if (wosMatch2) {
      wos = wosMatch2[1].trim()
    }
  }

  // Extract Scopus (plain text, no link)
  let scopus: string | undefined
  const scopusRegex = /<div[^>]*title="scopus"[^>]*>[\s\S]*?\/>\s*\n?\s*(\d+)/
  const scopusMatch = scopusRegex.exec(block)
  if (scopusMatch) {
    scopus = scopusMatch[1].trim()
  }

  return {
    titlesBeforeName,
    firstName,
    lastName,
    titlesAfterName,
    email,
    phone,
    office,
    photoUrl,
    orcid,
    publons,
    wos,
    scopus,
    categories: [category],
    detailUrl,
  }
}

// ─── Photo Download Helper ───

async function downloadPhoto(photoUrl: string): Promise<Buffer | null> {
  try {
    const res = await fetch(photoUrl)
    if (!res.ok) return null
    const arrayBuffer = await res.arrayBuffer()
    return Buffer.from(arrayBuffer)
  } catch {
    return null
  }
}

// ─── Main Scraper Route ───

export async function POST(request: NextRequest) {
  const payload = await getPayload({ config: configPromise })
  const cookieHeader = request.headers.get('cookie')
  if (!cookieHeader) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const headers = new Headers()
    headers.set('cookie', cookieHeader)
    const { user } = await payload.auth({ headers })
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  } catch {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const log: string[] = []
  const addLog = (msg: string) => {
    log.push(msg)
  }

  try {
    // ─── Step 1: Ensure categories exist ───
    addLog('Step 1: Ensuring contact categories exist...')
    const categoryIds: Record<string, number> = {}

    for (const [slug, labels] of Object.entries(CATEGORIES)) {
      const existing = await payload.find({
        collection: 'contact-categories',
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 0,
      })

      if (existing.docs.length > 0) {
        categoryIds[slug] = existing.docs[0].id
        addLog(`  Category "${labels.sk}" already exists (id: ${existing.docs[0].id})`)
      } else {
        const created = await payload.create({
          collection: 'contact-categories',
          data: {
            title: labels.sk,
            slug,
          },
        })

        // Update English locale
        await payload.update({
          collection: 'contact-categories',
          id: created.id,
          locale: 'en',
          data: {
            title: labels.en,
          },
        })

        categoryIds[slug] = created.id
        addLog(`  Created category "${labels.sk}" / "${labels.en}" (id: ${created.id})`)
      }
    }

    // ─── Step 2: Scrape all listing pages ───
    addLog('Step 2: Scraping listing pages...')

    // Map to merge contacts that appear on multiple pages (by lastName + firstName)
    const contactMap = new Map<string, ScrapedContact>()

    for (const { url, category } of LISTING_PAGES) {
      addLog(`  Fetching ${url}...`)

      const res = await fetch(url)
      if (!res.ok) {
        addLog(`  ERROR: Failed to fetch ${url} (${res.status})`)
        continue
      }

      const html = await res.text()
      let contacts: ScrapedContact[]

      if (category === 'management') {
        contacts = parseManagementPage(html)
      } else {
        contacts = parseListingPage(html, category)
      }

      addLog(`  Found ${contacts.length} contacts on ${category} page`)

      for (const contact of contacts) {
        const key = `${contact.lastName.toLowerCase()}_${contact.firstName.toLowerCase()}`
        const existing = contactMap.get(key)

        if (existing) {
          // Merge categories
          for (const cat of contact.categories) {
            if (!existing.categories.includes(cat)) {
              existing.categories.push(cat)
            }
          }
          // Only management page has subtitle
          if (contact.subtitle && !existing.subtitle) {
            existing.subtitle = contact.subtitle
          }
          // Fill in academic IDs if not already set
          if (contact.orcid && !existing.orcid) existing.orcid = contact.orcid
          if (contact.publons && !existing.publons) existing.publons = contact.publons
          if (contact.wos && !existing.wos) existing.wos = contact.wos
          if (contact.scopus && !existing.scopus) existing.scopus = contact.scopus
          // Fill in contact info if not already set
          if (contact.email && !existing.email) existing.email = contact.email
          if (contact.phone && !existing.phone) existing.phone = contact.phone
          if (contact.office && !existing.office) existing.office = contact.office
          if (contact.photoUrl && !existing.photoUrl) existing.photoUrl = contact.photoUrl
          if (contact.detailUrl && !existing.detailUrl) existing.detailUrl = contact.detailUrl
        } else {
          contactMap.set(key, { ...contact })
        }
      }

      // Small delay between requests
      await new Promise((r) => setTimeout(r, 300))
    }

    addLog(`Total unique contacts: ${contactMap.size}`)

    // ─── Step 3: Create/update contacts in Payload ───
    addLog('Step 3: Creating/updating contacts...')

    let created = 0
    let updated = 0
    let errors = 0

    for (const [, contact] of contactMap) {
      try {
        // Find existing contact by lastName + firstName
        const existing = await payload.find({
          collection: 'contacts',
          where: {
            and: [
              { lastName: { equals: contact.lastName } },
              { firstName: { equals: contact.firstName } },
            ],
          },
          limit: 1,
          depth: 0,
        })

        // Resolve category IDs
        const contactCategoryIds = contact.categories
          .map((cat) => categoryIds[cat])
          .filter(Boolean)

        // Download and upload photo if available
        let photoId: number | undefined
        if (contact.photoUrl) {
          try {
            // Get a higher-resolution version of the photo
            // WordPress thumbnails have patterns like -150x150, -180x180, -226x300
            // Remove the size suffix to get the original
            const fullPhotoUrl = contact.photoUrl.replace(/-\d+x\d+\./, '.')

            const photoBuffer = await downloadPhoto(fullPhotoUrl)
            if (photoBuffer) {
              const fileName = `${toSlug(contact.firstName)}-${toSlug(contact.lastName)}.${fullPhotoUrl.split('.').pop()?.split('?')[0] || 'jpg'}`

              // Check if media with this filename already exists
              const existingMedia = await payload.find({
                collection: 'media',
                where: { filename: { equals: fileName } },
                limit: 1,
                depth: 0,
              })

              if (existingMedia.docs.length > 0) {
                photoId = existingMedia.docs[0].id
              } else {
                const uploaded = await payload.create({
                  collection: 'media',
                  data: {
                    alt: `${contact.firstName} ${contact.lastName}`,
                  },
                  file: {
                    data: photoBuffer,
                    name: fileName,
                    mimetype: fullPhotoUrl.endsWith('.png') ? 'image/png' : 'image/jpeg',
                    size: photoBuffer.length,
                  },
                })
                photoId = uploaded.id
              }
            }
          } catch (_e) {
            addLog(`  Warning: Failed to download photo for ${contact.firstName} ${contact.lastName}`)
          }
        }

        const contactData: Partial<RequiredDataFromCollectionSlug<'contacts'>> = {
          firstName: contact.firstName,
          lastName: contact.lastName,
          titlesBeforeName: contact.titlesBeforeName || undefined,
          titlesAfterName: contact.titlesAfterName || undefined,
          email: contact.email || undefined,
          phone: contact.phone || undefined,
          office: contact.office || undefined,
          orcid: contact.orcid || undefined,
          publons: contact.publons || undefined,
          wos: contact.wos || undefined,
          scopus: contact.scopus || undefined,
          category: contactCategoryIds,
        }

        // Only set subtitle if it exists (from management page)
        if (contact.subtitle) {
          contactData.subtitle = contact.subtitle
        }

        if (photoId) {
          contactData.photo = photoId
        }

        if (existing.docs.length > 0) {
          const existingDoc = existing.docs[0]

          // Merge categories: keep existing + add new
          const existingCatIds = Array.isArray(existingDoc.category)
            ? (existingDoc.category as (number | { id: number })[]).map((c) =>
                typeof c === 'number' ? c : c.id,
              )
            : []
          const mergedCatIds = [...new Set([...existingCatIds, ...contactCategoryIds])]
          contactData.category = mergedCatIds

          // Don't overwrite existing data with empty values
          if (!contact.email && existingDoc.email) delete contactData.email
          if (!contact.phone && existingDoc.phone) delete contactData.phone
          if (!contact.office && existingDoc.office) delete contactData.office
          if (!contact.orcid && existingDoc.orcid) delete contactData.orcid
          if (!contact.publons && existingDoc.publons) delete contactData.publons
          if (!contact.wos && existingDoc.wos) delete contactData.wos
          if (!contact.scopus && existingDoc.scopus) delete contactData.scopus
          if (!contact.subtitle && existingDoc.subtitle) delete contactData.subtitle
          if (!photoId && existingDoc.photo) delete contactData.photo

          await payload.update({
            collection: 'contacts',
            id: existingDoc.id,
            data: contactData as RequiredDataFromCollectionSlug<'contacts'>,
            depth: 0,
            context: { skipAutoAssign: true },
          })
          updated++
          addLog(`  Updated: ${contact.titlesBeforeName} ${contact.firstName} ${contact.lastName} ${contact.titlesAfterName ? ', ' + contact.titlesAfterName : ''} [${contact.categories.join(', ')}]`)
        } else {
          await payload.create({
            collection: 'contacts',
            data: contactData as RequiredDataFromCollectionSlug<'contacts'>,
            depth: 0,
            context: { skipAutoAssign: true },
          })
          created++
          addLog(`  Created: ${contact.titlesBeforeName} ${contact.firstName} ${contact.lastName} ${contact.titlesAfterName ? ', ' + contact.titlesAfterName : ''} [${contact.categories.join(', ')}]`)
        }

        // Small delay
        await new Promise((r) => setTimeout(r, 100))
      } catch (e) {
        errors++
        addLog(`  ERROR: Failed to process ${contact.firstName} ${contact.lastName}: ${e instanceof Error ? e.message : String(e)}`)
      }
    }

    addLog(`\nDone! Created: ${created}, Updated: ${updated}, Errors: ${errors}`)

    return NextResponse.json({
      success: true,
      processed: contactMap.size,
      created,
      updated,
      errors,
      log,
    })
  } catch (e) {
    addLog(`FATAL ERROR: ${e instanceof Error ? e.message : String(e)}`)
    return NextResponse.json(
      {
        success: false,
        error: e instanceof Error ? e.message : 'Unknown error',
        log,
      },
      { status: 500 },
    )
  }
}
