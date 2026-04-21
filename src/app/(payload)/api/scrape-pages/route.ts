import { NextRequest, NextResponse } from 'next/server'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import configPromise from '@payload-config'

// ─── Types ───

interface WPPost {
  id: number
  title: { rendered: string }
  content: { rendered: string }
  slug: string
  featured_media: number
  status: string
  link: string
}

interface WPMedia {
  source_url: string
}

// ─── Targets ───

const WP_BASE = 'https://kps.fei.tuke.sk/wp-json/wp/v2'

// Standard `pages` to import — rest of /pages are unused theme demos
const ALLOWED_PAGE_IDS = new Set([447, 1221])

// Custom slug overrides for nicer URLs (WP slugs are noisy: `bakalarske-vzdelanie-2`, `rd`)
const SLUG_OVERRIDES: Record<number, string> = {
  447: 'o-katedre',
  1221: 'odkazy',
  561: 'bakalarske-studium',
  563: 'inzinierske-studium',
  565: 'doktorandske-studium',
}

// English title fallbacks (WP only has SK content; add basic EN for these)
const TITLE_EN: Record<number, string> = {
  447: 'About the Department',
  1221: 'Links',
  561: "Bachelor's Programme",
  563: "Engineering Programme",
  565: 'Doctoral Programme',
}

// ─── HTML helpers ───

function decodeEntities(html: string): string {
  return html
    .replace(/&#038;/g, '&')
    .replace(/&#8211;/g, '–')
    .replace(/&#8217;/g, '\u2019')
    .replace(/&#8220;/g, '\u201C')
    .replace(/&#8221;/g, '\u201D')
    .replace(/&#8222;/g, '\u201E')
    .replace(/&#8230;/g, '\u2026')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#\d+;/g, (m) => String.fromCharCode(parseInt(m.slice(2, -1))))
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, '').trim()
}

/**
 * Parse inline HTML content (bold, italic, links) into Lexical text nodes.
 */
function parseInlineContent(html: string): Record<string, unknown>[] {
  const nodes: Record<string, unknown>[] = []
  const parts = html.split(
    /(<a[^>]*>[\s\S]*?<\/a>|<strong[^>]*>[\s\S]*?<\/strong>|<b[^>]*>[\s\S]*?<\/b>|<em[^>]*>[\s\S]*?<\/em>|<i[^>]*>[\s\S]*?<\/i>)/g,
  )

  for (const part of parts) {
    if (!part) continue

    const linkMatch = part.match(/<a[^>]*href=["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/i)
    if (linkMatch) {
      const url = decodeEntities(linkMatch[1])
      const text = decodeEntities(stripTags(linkMatch[2])).trim()
      if (text && url && url !== '#') {
        nodes.push({
          type: 'link',
          children: [{ type: 'text', text, version: 1 }],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 3,
          fields: { linkType: 'custom', newTab: true, url },
        })
      } else if (text) {
        nodes.push({ type: 'text', text, version: 1 })
      }
      continue
    }

    const boldMatch = part.match(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/i)
    if (boldMatch) {
      const text = decodeEntities(stripTags(boldMatch[1])).trim()
      if (text) nodes.push({ type: 'text', text, format: 1, version: 1 })
      continue
    }

    const italicMatch = part.match(/<(?:em|i)[^>]*>([\s\S]*?)<\/(?:em|i)>/i)
    if (italicMatch) {
      const text = decodeEntities(stripTags(italicMatch[1])).trim()
      if (text) nodes.push({ type: 'text', text, format: 2, version: 1 })
      continue
    }

    const text = decodeEntities(stripTags(part)).trim()
    if (text) nodes.push({ type: 'text', text, version: 1 })
  }

  if (nodes.length === 0) {
    nodes.push({ type: 'text', text: '', version: 1 })
  }
  return nodes
}

/**
 * Strip noise (scripts, comments, figures, iframes) from WordPress HTML and
 * normalise <br> into paragraph breaks so each line becomes its own paragraph.
 */
function preCleanHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<figure[^>]*>[\s\S]*?<\/figure>/gi, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/<br\s*\/?>/gi, '</p><p>')
    .trim()
}

/**
 * Convert WordPress content HTML to Lexical JSON. Block-level matcher finds
 * <p>, <hN>, <ul>, <ol>, <blockquote> anywhere in the tree (regex doesn't care
 * about wrapping divs, so the WP/Bootstrap section/container/row/col wrappers
 * used by lab pages are transparent).
 */
function htmlToLexical(html: string): Record<string, unknown> {
  html = preCleanHtml(html)
  const children: Record<string, unknown>[] = []

  const blockRegex = /<(p|h[1-6]|ul|ol|blockquote)([^>]*)>([\s\S]*?)<\/\1>/gi
  let match: RegExpExecArray | null

  while ((match = blockRegex.exec(html)) !== null) {
    const tag = match[1].toLowerCase()
    const content = match[3]

    if (tag === 'p') {
      const text = decodeEntities(stripTags(content)).trim()
      if (text) {
        children.push({
          type: 'paragraph',
          children: parseInlineContent(content),
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        })
      }
    } else if (/^h[1-6]$/.test(tag)) {
      const level = parseInt(tag[1])
      const text = decodeEntities(stripTags(content)).trim()
      if (text) {
        children.push({
          type: 'heading',
          tag: `h${Math.max(2, Math.min(level, 4))}`,
          children: [{ type: 'text', text, version: 1 }],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        })
      }
    } else if (tag === 'ul' || tag === 'ol') {
      const items = content.match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || []
      const listChildren = items
        .map((item) => {
          const itemContent = item.match(/<li[^>]*>([\s\S]*?)<\/li>/i)?.[1] || ''
          const text = decodeEntities(stripTags(itemContent)).trim()
          if (!text) return null
          return {
            type: 'listitem',
            children: parseInlineContent(itemContent),
            direction: 'ltr',
            format: '',
            indent: 0,
            value: 1,
            version: 1,
          }
        })
        .filter(Boolean)

      if (listChildren.length > 0) {
        children.push({
          type: 'list',
          listType: tag === 'ul' ? 'bullet' : 'number',
          children: listChildren,
          direction: 'ltr',
          format: '',
          indent: 0,
          start: 1,
          tag,
          version: 1,
        })
      }
    } else if (tag === 'blockquote') {
      const text = decodeEntities(stripTags(content)).trim()
      if (text) {
        children.push({
          type: 'quote',
          children: [{ type: 'text', text, version: 1 }],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        })
      }
    }
  }

  if (children.length === 0) {
    const text = decodeEntities(stripTags(html)).trim()
    if (text) {
      children.push({
        type: 'paragraph',
        children: [{ type: 'text', text, version: 1 }],
        direction: 'ltr',
        format: '',
        indent: 0,
        version: 1,
      })
    }
  }

  if (children.length === 0) {
    children.push({
      type: 'paragraph',
      children: [{ type: 'text', text: '', version: 1 }],
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
    })
  }

  return {
    root: {
      type: 'root',
      children,
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
    },
  }
}

/** Extract all <img src="..."> URLs (full-size, deduped). */
function extractImageUrls(html: string): string[] {
  const urls = new Set<string>()
  const re = /<img[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi
  let m: RegExpExecArray | null
  while ((m = re.exec(html)) !== null) {
    // Strip WP size suffix like -180x120 to get the original
    const full = m[1].replace(/-\d+x\d+\./, '.')
    urls.add(full)
  }
  return [...urls]
}

// ─── Fetch helpers ───

async function externalFetch(url: string): Promise<Response> {
  return fetch(url, { cache: 'no-store', next: { revalidate: 0 } } as RequestInit)
}

async function fetchAll<T>(endpoint: string): Promise<T[]> {
  const all: T[] = []
  let page = 1
  while (true) {
    const res = await externalFetch(`${WP_BASE}/${endpoint}?per_page=100&page=${page}`)
    if (!res.ok) break
    const batch = (await res.json()) as T[]
    if (batch.length === 0) break
    all.push(...batch)
    const totalPages = parseInt(res.headers.get('x-wp-totalpages') || '1')
    if (page >= totalPages) break
    page++
    await new Promise((r) => setTimeout(r, 200))
  }
  return all
}

async function getMediaUrl(mediaId: number): Promise<string | null> {
  if (!mediaId) return null
  try {
    const res = await externalFetch(`${WP_BASE}/media/${mediaId}`)
    if (!res.ok) return null
    const m: WPMedia = await res.json()
    return m.source_url || null
  } catch {
    return null
  }
}

async function downloadBuffer(url: string): Promise<Buffer | null> {
  try {
    const res = await externalFetch(url)
    if (!res.ok) return null
    return Buffer.from(await res.arrayBuffer())
  } catch {
    return null
  }
}

function mimeFor(url: string): string {
  const ext = url.split('.').pop()?.split('?')[0]?.toLowerCase()
  if (ext === 'png') return 'image/png'
  if (ext === 'webp') return 'image/webp'
  if (ext === 'gif') return 'image/gif'
  if (ext === 'svg') return 'image/svg+xml'
  return 'image/jpeg'
}

/**
 * Upload an image into the media collection (idempotent by filename).
 * Returns the media doc id, or null on failure.
 */
async function ensureMedia(
  payload: Awaited<ReturnType<typeof getPayload>>,
  imageUrl: string,
  baseName: string,
  alt: string,
): Promise<number | null> {
  const ext = imageUrl.split('.').pop()?.split('?')[0]?.toLowerCase() || 'jpg'
  const fileName = `${baseName}.${ext}`

  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: fileName } },
    limit: 1,
    depth: 0,
  })
  if (existing.docs.length > 0) return existing.docs[0].id

  const buf = await downloadBuffer(imageUrl)
  if (!buf) return null

  try {
    const uploaded = await payload.create({
      collection: 'media',
      data: { alt },
      file: { data: buf, name: fileName, mimetype: mimeFor(imageUrl), size: buf.length },
    })
    return uploaded.id
  } catch {
    return null
  }
}

// ─── Block builders ───

type Block = Record<string, unknown>

function heroBlock(title: string, mediaId: number): Block {
  return {
    blockType: 'hero',
    style: 'primary',
    width: 'full',
    padding: 'default',
    height: 'default',
    slides: [
      {
        content: {
          root: {
            type: 'root',
            children: [
              {
                type: 'heading',
                tag: 'h1',
                children: [{ type: 'text', text: title, version: 1 }],
                direction: 'ltr',
                format: '',
                indent: 0,
                version: 1,
              },
            ],
            direction: 'ltr',
            format: '',
            indent: 0,
            version: 1,
          },
        },
        mediaType: 'image',
        image: mediaId,
      },
    ],
  }
}

function headingBlock(title: string): Block {
  return {
    blockType: 'heading',
    text: title,
    level: 'h1',
    alignment: 'left',
    style: 'leftBorder',
    accentColor: 'primary',
    marginBottom: 'lg',
  }
}

function titleBlock(title: string, mediaId?: number): Block {
  return mediaId ? heroBlock(title, mediaId) : headingBlock(title)
}

function contentBlock(lexical: Record<string, unknown>): Block {
  return {
    blockType: 'content',
    columns: [{ size: 'full', richText: lexical }],
  }
}

function galleryBlock(mediaIds: number[]): Block {
  return {
    blockType: 'gallery',
    displayMode: 'grid',
    columns: '3',
    visibleRows: 1,
    images: mediaIds.map((id) => ({ image: id })),
  }
}

// ─── Per-page-type builders ───

interface BuildResult {
  title: string
  slug: string
  layout: Block[]
  pageType?: string
}

async function buildSimplePage(
  payload: Awaited<ReturnType<typeof getPayload>>,
  wp: WPPost,
  isHome: boolean,
): Promise<BuildResult> {
  const title = decodeEntities(stripTags(wp.title.rendered))
  const slug = SLUG_OVERRIDES[wp.id] || wp.slug
  const lexical = htmlToLexical(wp.content.rendered)

  // Optional featured image as Hero
  const layout: Block[] = []
  let heroId: number | undefined
  if (wp.featured_media) {
    const url = await getMediaUrl(wp.featured_media)
    if (url) {
      const id = await ensureMedia(payload, url, `page-${slug}`, title)
      if (id) heroId = id
    }
  }
  layout.push(titleBlock(title, heroId))
  layout.push(contentBlock(lexical))

  return { title, slug, layout, pageType: isHome ? 'home' : 'default' }
}

async function buildLabPage(
  payload: Awaited<ReturnType<typeof getPayload>>,
  wp: WPPost,
): Promise<BuildResult> {
  const title = decodeEntities(stripTags(wp.title.rendered))
  const slug = wp.slug

  // Featured image → Hero
  let heroId: number | undefined
  if (wp.featured_media) {
    const url = await getMediaUrl(wp.featured_media)
    if (url) {
      const id = await ensureMedia(payload, url, `lab-${slug}-hero`, title)
      if (id) heroId = id
    }
  }

  // Inline images → Gallery (download each, dedup featured)
  const inlineUrls = extractImageUrls(wp.content.rendered)
  const galleryIds: number[] = []
  let i = 0
  for (const url of inlineUrls) {
    const id = await ensureMedia(payload, url, `lab-${slug}-${i++}`, title)
    if (id && id !== heroId) galleryIds.push(id)
  }

  // Strip <img> tags from content before lexical conversion
  const cleanedHtml = wp.content.rendered.replace(/<img[^>]*>/gi, '')
  const lexical = htmlToLexical(cleanedHtml)

  const layout: Block[] = [titleBlock(title, heroId), contentBlock(lexical)]
  if (galleryIds.length >= 2) {
    layout.push(galleryBlock(galleryIds))
  }

  return { title, slug, layout, pageType: 'default' }
}

// ─── Main route ───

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
  const addLog = (m: string) => log.push(m)

  try {

    // ─── Step 1: Collect target posts from WP REST API ───
    addLog('Step 1: Fetching WordPress posts...')

    const [pages, vzdelanie, labs] = await Promise.all([
      fetchAll<WPPost>('pages'),
      fetchAll<WPPost>('vzdelanie'),
      fetchAll<WPPost>('laboratoria_kemt'),
    ])

    addLog(`  pages: ${pages.length} (will keep allow-listed only)`)
    addLog(`  vzdelanie: ${vzdelanie.length}`)
    addLog(`  laboratoria_kemt: ${labs.length}`)

    type Target = { wp: WPPost; kind: 'page' | 'vzdelanie' | 'lab' }
    const targets: Target[] = []

    for (const p of pages) {
      if (ALLOWED_PAGE_IDS.has(p.id) && p.status === 'publish') {
        targets.push({ wp: p, kind: 'page' })
      }
    }
    for (const v of vzdelanie) {
      // Keep only the explicitly mapped ones — others are theme-import duplicates
      if (SLUG_OVERRIDES[v.id] && v.status === 'publish') {
        targets.push({ wp: v, kind: 'vzdelanie' })
      }
    }
    for (const l of labs) {
      // Skip empty drafts and entries with no real content
      const text = stripTags(l.content.rendered).trim()
      if (l.status === 'publish' && text.length > 50) {
        targets.push({ wp: l, kind: 'lab' })
      }
    }

    addLog(`Total targets: ${targets.length}`)

    // Pre-load every existing page slug across both locales so the per-target
    // skip check is in-memory (and works whether the slug lives in SK or EN).
    const existingSlugs = new Set<string>()
    for (const locale of ['sk', 'en'] as const) {
      const all = await payload.find({
        collection: 'pages',
        limit: 0,
        depth: 0,
        pagination: false,
        locale,
      })
      for (const p of all.docs) {
        if (typeof p.slug === 'string') existingSlugs.add(p.slug)
      }
    }
    addLog(`Pre-loaded ${existingSlugs.size} existing slugs across locales`)

    // ─── Step 2: Build & upsert pages ───
    addLog('Step 2: Creating pages in Payload...')

    let created = 0
    let skipped = 0
    let errors = 0

    for (const { wp, kind } of targets) {
      try {
        const intendedSlug = SLUG_OVERRIDES[wp.id] || wp.slug

        if (existingSlugs.has(intendedSlug)) {
          addLog(`  Skipped (exists): ${intendedSlug}`)
          skipped++
          continue
        }

        let result: BuildResult
        if (kind === 'lab') {
          result = await buildLabPage(payload, wp)
        } else {
          const isHome = wp.id === 447
          result = await buildSimplePage(payload, wp, isHome)
        }

        const createdDoc = await payload.create({
          collection: 'pages',
          data: {
            title: result.title,
            slug: result.slug,
            pageType: result.pageType as 'default' | 'home',
            layout: result.layout as RequiredDataFromCollectionSlug<'pages'>['layout'],
            _status: 'published',
          },
        })

        // English title fallback if we have one (content stays in SK — same locale)
        if (TITLE_EN[wp.id]) {
          await payload.update({
            collection: 'pages',
            id: createdDoc.id,
            locale: 'en',
            data: { title: TITLE_EN[wp.id] },
          })
        }

        existingSlugs.add(result.slug)
        created++
        addLog(`  Created [${kind}]: "${result.title}" (slug: ${result.slug})`)

        await new Promise((r) => setTimeout(r, 200))
      } catch (e) {
        errors++
        addLog(`  ERROR: ${wp.slug} — ${e instanceof Error ? e.message : String(e)}`)
      }
    }

    addLog(`\nDone. Created: ${created}, Skipped: ${skipped}, Errors: ${errors}`)

    return NextResponse.json({
      success: true,
      total: targets.length,
      created,
      skipped,
      errors,
      log,
    })
  } catch (e) {
    addLog(`FATAL ERROR: ${e instanceof Error ? e.message : String(e)}`)
    return NextResponse.json(
      { success: false, error: e instanceof Error ? e.message : 'Unknown error', log },
      { status: 500 },
    )
  }
}
