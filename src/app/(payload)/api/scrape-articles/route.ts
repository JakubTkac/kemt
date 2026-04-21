import { NextRequest, NextResponse } from 'next/server'
import { getPayload, type RequiredDataFromCollectionSlug } from 'payload'
import configPromise from '@payload-config'

// ─── Types ───

interface WPArticle {
  id: number
  title: { rendered: string }
  content: { rendered: string }
  excerpt: { rendered: string }
  date: string
  slug: string
  featured_media: number
  link: string
}

interface WPMedia {
  source_url: string
  media_details?: {
    sizes?: Record<string, { source_url: string }>
  }
}

// ─── Category definitions ───

const CATEGORIES: Record<string, { sk: string; en: string }> = {
  oznamy: { sk: 'Oznamy', en: 'Announcements' },
  novinky: { sk: 'Katedrové aktivity', en: 'Department Activities' },
}

const API_ENDPOINTS: { url: string; category: 'oznamy' | 'novinky' }[] = [
  { url: 'https://kps.fei.tuke.sk/wp-json/wp/v2/oznamy_kemt', category: 'oznamy' },
  { url: 'https://kps.fei.tuke.sk/wp-json/wp/v2/novinky_kemt', category: 'novinky' },
]

// ─── HTML → Lexical Helpers ───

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
    .replace(/&#\d+;/g, (m) => {
      const code = parseInt(m.slice(2, -1))
      return String.fromCharCode(code)
    })
    .replace(/\\u[\dA-Fa-f]{4}/g, (m) => {
      return String.fromCharCode(parseInt(m.slice(2), 16))
    })
    .replace(/\\\//g, '/')
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, '').trim()
}

/**
 * Parse inline HTML content (bold, italic, links) into Lexical text nodes
 */
function parseInlineContent(html: string): Record<string, unknown>[] {
  const nodes: Record<string, unknown>[] = []
  const parts = html.split(
    /(<a[^>]*>[\s\S]*?<\/a>|<strong[^>]*>[\s\S]*?<\/strong>|<b[^>]*>[\s\S]*?<\/b>|<em[^>]*>[\s\S]*?<\/em>|<i[^>]*>[\s\S]*?<\/i>)/g,
  )

  for (const part of parts) {
    if (!part) continue

    const linkMatch = part.match(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/)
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

    const boldMatch = part.match(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/)
    if (boldMatch) {
      const text = decodeEntities(stripTags(boldMatch[1])).trim()
      if (text) {
        nodes.push({ type: 'text', text, format: 1, version: 1 })
      }
      continue
    }

    const italicMatch = part.match(/<(?:em|i)[^>]*>([\s\S]*?)<\/(?:em|i)>/)
    if (italicMatch) {
      const text = decodeEntities(stripTags(italicMatch[1])).trim()
      if (text) {
        nodes.push({ type: 'text', text, format: 2, version: 1 })
      }
      continue
    }

    const text = decodeEntities(stripTags(part)).trim()
    if (text) {
      nodes.push({ type: 'text', text, version: 1 })
    }
  }

  if (nodes.length === 0) {
    nodes.push({ type: 'text', text: '', version: 1 })
  }
  return nodes
}

/**
 * Convert WordPress content HTML to Lexical JSON for Payload richText
 */
function htmlToLexical(html: string): Record<string, unknown> {
  // Clean up WordPress-specific markup
  html = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<!-- .*? -->/g, '')
    .replace(/<figure[^>]*>[\s\S]*?<\/figure>/gi, '') // remove figure/image blocks (we use heroImage)
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .trim()

  const children: Record<string, unknown>[] = []

  // Match block-level elements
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
    } else if (tag.match(/^h[1-6]$/)) {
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

  // Fallback: if no block elements found, treat as plain text paragraphs
  if (children.length === 0) {
    const text = decodeEntities(stripTags(html)).trim()
    if (text) {
      // Split by double newlines into paragraphs
      const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim())
      for (const p of paragraphs) {
        children.push({
          type: 'paragraph',
          children: [{ type: 'text', text: p.trim(), version: 1 }],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        })
      }
    }
  }

  // Ensure at least one empty paragraph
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

// ─── External fetch wrapper (bypasses Next.js fetch patching) ───

async function externalFetch(url: string): Promise<Response> {
  return fetch(url, { cache: 'no-store', next: { revalidate: 0 } } as RequestInit)
}

// ─── Image Download Helper ───

async function downloadImage(imageUrl: string): Promise<Buffer | null> {
  try {
    const res = await externalFetch(imageUrl)
    if (!res.ok) return null
    const arrayBuffer = await res.arrayBuffer()
    return Buffer.from(arrayBuffer)
  } catch {
    return null
  }
}

// ─── Fetch featured image URL from WP media endpoint ───

async function getMediaUrl(mediaId: number): Promise<string | null> {
  if (!mediaId || mediaId === 0) return null
  try {
    const res = await externalFetch(`https://kps.fei.tuke.sk/wp-json/wp/v2/media/${mediaId}`)
    if (!res.ok) return null
    const media: WPMedia = await res.json()
    return media.source_url || null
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
  const addLog = (msg: string) => log.push(msg)

  try {

    // ─── Step 1: Ensure article categories exist ───
    addLog('Step 1: Ensuring article categories exist...')
    const categoryIds: Record<string, number> = {}

    for (const [slug, labels] of Object.entries(CATEGORIES)) {
      const existing = await payload.find({
        collection: 'article-categories',
        where: { slug: { equals: slug } },
        limit: 1,
        depth: 0,
      })

      if (existing.docs.length > 0) {
        categoryIds[slug] = existing.docs[0].id
        addLog(`  Category "${labels.sk}" already exists (id: ${existing.docs[0].id})`)
      } else {
        const created = await payload.create({
          collection: 'article-categories',
          data: { title: labels.sk, slug },
        })
        await payload.update({
          collection: 'article-categories',
          id: created.id,
          locale: 'en',
          data: { title: labels.en },
        })
        categoryIds[slug] = created.id
        addLog(`  Created category "${labels.sk}" / "${labels.en}" (id: ${created.id})`)
      }
    }

    // ─── Step 2: Fetch all articles via WordPress REST API ───
    addLog('Step 2: Fetching articles via WordPress REST API...')

    const allArticles: { article: WPArticle; category: 'oznamy' | 'novinky' }[] = []

    for (const { url, category } of API_ENDPOINTS) {
      let page = 1
      let hasMore = true

      while (hasMore) {
        const apiUrl = `${url}?per_page=100&page=${page}&orderby=date&order=desc`
        addLog(`  Fetching ${apiUrl}...`)
        const res = await externalFetch(apiUrl)

        if (!res.ok) {
          if (res.status === 400) {
            // No more pages
            hasMore = false
            continue
          }
          addLog(`  ERROR: Failed to fetch ${apiUrl} (${res.status})`)
          hasMore = false
          continue
        }

        const articles: WPArticle[] = await res.json()
        if (articles.length === 0) {
          hasMore = false
          continue
        }

        for (const article of articles) {
          allArticles.push({ article, category })
        }

        addLog(`  Found ${articles.length} articles on page ${page}`)

        // Check if there are more pages
        const totalPages = parseInt(res.headers.get('x-wp-totalpages') || '1')
        hasMore = page < totalPages
        page++

        await new Promise((r) => setTimeout(r, 300))
      }
    }

    addLog(`Total articles from API: ${allArticles.length}`)

    // ─── Step 3: Create articles in Payload ───
    addLog('Step 3: Creating articles in Payload...')

    let created = 0
    let skipped = 0
    let errors = 0

    for (const { article: wpArticle, category } of allArticles) {
      try {
        const slug = wpArticle.slug

        // Check if already exists
        const existing = await payload.find({
          collection: 'articles',
          where: { slug: { equals: slug } },
          limit: 1,
          depth: 0,
        })

        if (existing.docs.length > 0) {
          addLog(`  Skipped (exists): ${slug}`)
          skipped++
          continue
        }

        // Clean title
        const title = decodeEntities(stripTags(wpArticle.title.rendered)).trim()
        if (!title) {
          addLog(`  ERROR: Empty title for slug ${slug}`)
          errors++
          continue
        }

        // Date
        const publishedAt = new Date(wpArticle.date).toISOString()

        // Download hero image via WP media API
        let heroImageId: number | undefined
        if (wpArticle.featured_media && wpArticle.featured_media > 0) {
          try {
            const imageUrl = await getMediaUrl(wpArticle.featured_media)
            if (imageUrl) {
              // Get full-size URL (remove WP size suffix like -1024x860)
              const fullImageUrl = imageUrl.replace(/-\d+x\d+\./, '.')
              const imageBuffer = await downloadImage(fullImageUrl)

              if (imageBuffer) {
                const ext = fullImageUrl.split('.').pop()?.split('?')[0] || 'jpg'
                const fileName = `article-${slug}.${ext}`

                const existingMedia = await payload.find({
                  collection: 'media',
                  where: { filename: { equals: fileName } },
                  limit: 1,
                  depth: 0,
                })

                if (existingMedia.docs.length > 0) {
                  heroImageId = existingMedia.docs[0].id
                } else {
                  const uploaded = await payload.create({
                    collection: 'media',
                    data: { alt: title },
                    file: {
                      data: imageBuffer,
                      name: fileName,
                      mimetype:
                        ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg',
                      size: imageBuffer.length,
                    },
                  })
                  heroImageId = uploaded.id
                }
              }
            }
          } catch {
            addLog(`  Warning: Failed to download hero image for "${title}"`)
          }
        }

        // Convert WP content HTML to Lexical JSON
        const lexicalContent = htmlToLexical(wpArticle.content.rendered)

        // Create article
        await payload.create({
          collection: 'articles',
          data: {
            title,
            slug,
            publishedAt,
            heroImage: heroImageId || undefined,
            category: categoryIds[category],
            layout: [
              {
                blockType: 'content',
                columns: [{ size: 'full', richText: lexicalContent }],
              },
            ] as RequiredDataFromCollectionSlug<'articles'>['layout'],
            _status: 'published',
          },
        })

        created++
        addLog(`  Created: "${title}" (${publishedAt.slice(0, 10)})`)

        // Rate limit
        await new Promise((r) => setTimeout(r, 200))
      } catch (e) {
        errors++
        addLog(`  ERROR: ${wpArticle.slug} — ${e instanceof Error ? e.message : String(e)}`)
      }
    }

    addLog(`\nDone! Created: ${created}, Skipped: ${skipped}, Errors: ${errors}`)

    return NextResponse.json({
      success: true,
      total: allArticles.length,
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
