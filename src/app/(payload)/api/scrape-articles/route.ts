import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { toSlug } from '@/utilities/toSlug'

// ─── Types ───

interface ScrapedArticle {
  title: string
  slug: string
  publishedAt: string // ISO date
  heroImageUrl?: string
  category: 'oznamy' | 'novinky'
  bodyHtml: string // raw HTML content
  sourceUrl: string
}

// ─── Category definitions ───

const CATEGORIES: Record<string, { sk: string; en: string }> = {
  oznamy: { sk: 'Oznamy', en: 'Announcements' },
  novinky: { sk: 'Katedrové aktivity', en: 'Department Activities' },
}

const LISTING_PAGES: { url: string; category: 'oznamy' | 'novinky' }[] = [
  { url: 'https://kps.fei.tuke.sk/oznamy_kemt/', category: 'oznamy' },
  { url: 'https://kps.fei.tuke.sk/novinky_kemt/', category: 'novinky' },
]

// ─── HTML Parsing Helpers ───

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
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, '').trim()
}

/**
 * Parse Slovak date "18.02.2026" to ISO string
 */
function parseSlovakDate(dateStr: string): string {
  const parts = dateStr.trim().match(/(\d{1,2})\.(\d{1,2})\.(\d{4})/)
  if (!parts) return new Date().toISOString()
  const [, day, month, year] = parts
  return new Date(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T12:00:00`).toISOString()
}

/**
 * Extract article URLs from a listing page
 */
function parseListingPage(html: string, category: 'oznamy' | 'novinky'): { url: string; category: 'oznamy' | 'novinky' }[] {
  const articles: { url: string; category: 'oznamy' | 'novinky' }[] = []
  const basePath = category === 'oznamy' ? 'oznamy_kemt' : 'novinky_kemt'

  // Find all links to individual articles
  const linkRegex = new RegExp(
    `href="(https?://kps\\.fei\\.tuke\\.sk/${basePath}/[^"]+/)"`,
    'g',
  )
  let match: RegExpExecArray | null
  const seen = new Set<string>()

  while ((match = linkRegex.exec(html)) !== null) {
    const url = match[1]
    if (!seen.has(url)) {
      seen.add(url)
      articles.push({ url, category })
    }
  }

  return articles
}

/**
 * Parse an article detail page
 */
function parseArticleDetail(
  html: string,
  sourceUrl: string,
  category: 'oznamy' | 'novinky',
): ScrapedArticle | null {
  // Extract title — WordPress uses <h2> or entry-title
  let title = ''
  const titleRegex = /<h[12][^>]*class="[^"]*entry-title[^"]*"[^>]*>([\s\S]*?)<\/h[12]>/
  const titleMatch = titleRegex.exec(html)
  if (titleMatch) {
    title = decodeEntities(stripTags(titleMatch[1]))
  }
  if (!title) {
    // Fallback: first h2 in content
    const h2Regex = /<h2[^>]*>([\s\S]*?)<\/h2>/
    const h2Match = h2Regex.exec(html)
    if (h2Match) {
      title = decodeEntities(stripTags(h2Match[1]))
    }
  }
  if (!title) {
    // Fallback: og:title
    const ogRegex = /<meta[^>]*property="og:title"[^>]*content="([^"]*)"[^>]*>/
    const ogMatch = ogRegex.exec(html)
    if (ogMatch) {
      title = decodeEntities(ogMatch[1])
    }
  }
  if (!title) return null

  // Extract date
  let publishedAt = new Date().toISOString()
  // Look for datePublished in JSON-LD or meta
  const dateRegex = /"datePublished"\s*:\s*"([^"]+)"/
  const dateMatch = dateRegex.exec(html)
  if (dateMatch) {
    publishedAt = new Date(dateMatch[1]).toISOString()
  } else {
    // Fallback: look for Slovak date pattern near the title
    const skDateRegex = /(\d{1,2}\.\d{1,2}\.\d{4})/
    const skDateMatch = skDateRegex.exec(html)
    if (skDateMatch) {
      publishedAt = parseSlovakDate(skDateMatch[1])
    }
  }

  // Extract featured/hero image
  let heroImageUrl: string | undefined
  // og:image is most reliable
  const ogImgRegex = /<meta[^>]*property="og:image"[^>]*content="([^"]*)"[^>]*>/
  const ogImgMatch = ogImgRegex.exec(html)
  if (ogImgMatch) {
    heroImageUrl = ogImgMatch[1]
  }
  if (!heroImageUrl) {
    // Look for wp-post-image
    const wpImgRegex = /<img[^>]*class="[^"]*wp-post-image[^"]*"[^>]*src="([^"]+)"[^>]*>/
    const wpImgMatch = wpImgRegex.exec(html)
    if (wpImgMatch) {
      heroImageUrl = wpImgMatch[1]
    }
  }

  // Extract body content
  let bodyHtml = ''
  // WordPress typically uses entry-content or post-content
  const contentRegex = /<div[^>]*class="[^"]*(?:entry-content|post-content|pgs-entry-content)[^"]*"[^>]*>([\s\S]*?)<\/div>\s*(?:<\/div>|<div[^>]*class="[^"]*(?:post-footer|entry-footer|sharedaddy))/
  const contentMatch = contentRegex.exec(html)
  if (contentMatch) {
    bodyHtml = contentMatch[1].trim()
  }
  if (!bodyHtml) {
    // Broader fallback: find content between entry-content div and next major section
    const broadRegex = /<div[^>]*class="[^"]*entry-content[^"]*"[^>]*>([\s\S]*?)(?:<footer|<nav|<div[^>]*class="[^"]*(?:comments|related|post-navigation))/
    const broadMatch = broadRegex.exec(html)
    if (broadMatch) {
      bodyHtml = broadMatch[1].trim()
    }
  }
  if (!bodyHtml) {
    // Last fallback: find the section with the most paragraphs
    const allSections = html.match(/<section[^>]*>([\s\S]*?)<\/section>/g) || []
    // Find the section that contains the most <p> tags — that's likely the content
    let maxPs = 0
    for (const section of allSections) {
      const pCount = (section.match(/<p/g) || []).length
      if (pCount > maxPs) {
        maxPs = pCount
        const innerMatch = section.match(/<section[^>]*>([\s\S]*)<\/section>/)
        if (innerMatch) bodyHtml = innerMatch[1].trim()
      }
    }
  }

  // Clean up bodyHtml — remove script tags, style tags, empty divs
  bodyHtml = bodyHtml
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\s*style="[^"]*"/gi, '')
    .replace(/\s*class="[^"]*"/gi, '')
    .replace(/<div[^>]*>\s*<\/div>/gi, '')
    .trim()

  // Derive slug from URL
  const urlParts = sourceUrl.replace(/\/$/, '').split('/')
  const slug = urlParts[urlParts.length - 1] || toSlug(title)

  return {
    title,
    slug,
    publishedAt,
    heroImageUrl,
    category,
    bodyHtml,
    sourceUrl,
  }
}

/**
 * Convert cleaned HTML to Lexical JSON structure for Payload richText
 */
function htmlToLexical(html: string): Record<string, unknown> {
  const children: Record<string, unknown>[] = []

  // Split into block-level elements
  const blockRegex = /<(p|h[1-6]|ul|ol|li|blockquote|figure|img)([^>]*)>([\s\S]*?)<\/\1>|<(img|br|hr)([^>]*)\/?>|([^<]+)/g
  let blockMatch: RegExpExecArray | null

  while ((blockMatch = blockRegex.exec(html)) !== null) {
    const tag = blockMatch[1] || blockMatch[4]
    const content = blockMatch[3] || ''
    const textOnly = blockMatch[6]

    if (textOnly) {
      const trimmed = textOnly.trim()
      if (trimmed) {
        children.push({
          type: 'paragraph',
          children: [{ type: 'text', text: decodeEntities(trimmed), version: 1 }],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        })
      }
      continue
    }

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
    } else if (tag?.match(/^h[1-6]$/)) {
      const level = parseInt(tag[1])
      const text = decodeEntities(stripTags(content)).trim()
      if (text) {
        children.push({
          type: 'heading',
          tag: `h${Math.max(2, level)}`, // clamp to h2-h6
          children: [{ type: 'text', text, version: 1 }],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        })
      }
    } else if (tag === 'ul' || tag === 'ol') {
      const items = content.match(/<li[^>]*>([\s\S]*?)<\/li>/g) || []
      const listChildren = items.map((item) => {
        const itemContent = item.match(/<li[^>]*>([\s\S]*?)<\/li>/)?.[1] || ''
        return {
          type: 'listitem',
          children: [{ type: 'text', text: decodeEntities(stripTags(itemContent)).trim(), version: 1 }],
          direction: 'ltr',
          format: '',
          indent: 0,
          value: 1,
          version: 1,
        }
      })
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
    }
  }

  if (children.length === 0) {
    // Fallback: treat entire HTML as one paragraph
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

/**
 * Parse inline HTML content (bold, italic, links) into Lexical text nodes
 */
function parseInlineContent(html: string): Record<string, unknown>[] {
  const nodes: Record<string, unknown>[] = []

  // Simple approach: extract links and bold/italic, rest as plain text
  const parts = html.split(/(<a[^>]*>[\s\S]*?<\/a>|<strong[^>]*>[\s\S]*?<\/strong>|<b[^>]*>[\s\S]*?<\/b>|<em[^>]*>[\s\S]*?<\/em>|<i[^>]*>[\s\S]*?<\/i>)/g)

  for (const part of parts) {
    if (!part) continue

    const linkMatch = part.match(/<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/)
    if (linkMatch) {
      const url = linkMatch[1]
      const text = decodeEntities(stripTags(linkMatch[2])).trim()
      if (text) {
        nodes.push({
          type: 'link',
          children: [{ type: 'text', text, version: 1 }],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 3,
          fields: {
            linkType: 'custom',
            newTab: true,
            url,
          },
        })
      }
      continue
    }

    const boldMatch = part.match(/<(?:strong|b)[^>]*>([\s\S]*?)<\/(?:strong|b)>/)
    if (boldMatch) {
      const text = decodeEntities(stripTags(boldMatch[1])).trim()
      if (text) {
        nodes.push({ type: 'text', text, format: 1, version: 1 }) // format 1 = bold
      }
      continue
    }

    const italicMatch = part.match(/<(?:em|i)[^>]*>([\s\S]*?)<\/(?:em|i)>/)
    if (italicMatch) {
      const text = decodeEntities(stripTags(italicMatch[1])).trim()
      if (text) {
        nodes.push({ type: 'text', text, format: 2, version: 1 }) // format 2 = italic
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

// ─── Photo Download Helper ───

async function downloadImage(imageUrl: string): Promise<Buffer | null> {
  try {
    const res = await fetch(imageUrl)
    if (!res.ok) return null
    const arrayBuffer = await res.arrayBuffer()
    return Buffer.from(arrayBuffer)
  } catch {
    return null
  }
}

// ─── Main Scraper Route ───

export async function POST() {
  const log: string[] = []
  const addLog = (msg: string) => {
    log.push(msg)
  }

  try {
    const payload = await getPayload({ config: configPromise })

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
          data: {
            title: labels.sk,
            slug,
          },
        })

        await payload.update({
          collection: 'article-categories',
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

    // ─── Step 2: Collect all article URLs ───
    addLog('Step 2: Collecting article URLs from listing pages...')
    const allArticleUrls: { url: string; category: 'oznamy' | 'novinky' }[] = []

    for (const { url, category } of LISTING_PAGES) {
      addLog(`  Fetching ${url}...`)
      const res = await fetch(url)
      if (!res.ok) {
        addLog(`  ERROR: Failed to fetch ${url} (${res.status})`)
        continue
      }
      const html = await res.text()
      const articles = parseListingPage(html, category)
      allArticleUrls.push(...articles)
      addLog(`  Found ${articles.length} articles on ${category} page`)
      await new Promise((r) => setTimeout(r, 300))
    }

    addLog(`Total article URLs: ${allArticleUrls.length}`)

    // ─── Step 3: Scrape each article detail page ───
    addLog('Step 3: Scraping article detail pages...')

    let created = 0
    let skipped = 0
    let errors = 0

    for (const { url, category } of allArticleUrls) {
      try {
        // Derive slug from URL to check if already exists
        const urlSlug = url.replace(/\/$/, '').split('/').pop() || ''

        const existing = await payload.find({
          collection: 'articles',
          where: { slug: { equals: urlSlug } },
          limit: 1,
          depth: 0,
        })

        if (existing.docs.length > 0) {
          addLog(`  Skipped (exists): ${urlSlug}`)
          skipped++
          continue
        }

        addLog(`  Fetching: ${url}`)
        const res = await fetch(url)
        if (!res.ok) {
          addLog(`  ERROR: Failed to fetch ${url} (${res.status})`)
          errors++
          continue
        }
        const html = await res.text()
        const article = parseArticleDetail(html, url, category)

        if (!article) {
          addLog(`  ERROR: Could not parse article at ${url}`)
          errors++
          continue
        }

        // Download and upload hero image
        let heroImageId: number | undefined
        if (article.heroImageUrl) {
          try {
            // Get full-size image (remove WP size suffix)
            const fullImageUrl = article.heroImageUrl.replace(/-\d+x\d+\./, '.')
            const imageBuffer = await downloadImage(fullImageUrl)

            if (imageBuffer) {
              const ext = fullImageUrl.split('.').pop()?.split('?')[0] || 'jpg'
              const fileName = `article-${article.slug}.${ext}`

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
                  data: {
                    alt: article.title,
                  },
                  file: {
                    data: imageBuffer,
                    name: fileName,
                    mimetype: ext === 'png' ? 'image/png' : 'image/jpeg',
                    size: imageBuffer.length,
                  },
                })
                heroImageId = uploaded.id
              }
            }
          } catch {
            addLog(`  Warning: Failed to download hero image for "${article.title}"`)
          }
        }

        // Convert body HTML to Lexical JSON for a Content block
        const lexicalContent = htmlToLexical(article.bodyHtml)

        // Create article in Payload
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (payload as any).create({
          collection: 'articles',
          data: {
            title: article.title,
            slug: article.slug,
            publishedAt: article.publishedAt,
            heroImage: heroImageId || undefined,
            category: categoryIds[article.category],
            layout: [
              {
                blockType: 'content',
                columns: [
                  {
                    size: 'full',
                    richText: lexicalContent,
                  },
                ],
              },
            ],
            _status: 'published',
          },
        })

        created++
        addLog(`  Created: "${article.title}" (${article.publishedAt.slice(0, 10)})`)

        // Rate limit
        await new Promise((r) => setTimeout(r, 200))
      } catch (e) {
        errors++
        addLog(`  ERROR: ${url} — ${e instanceof Error ? e.message : String(e)}`)
      }
    }

    addLog(`\nDone! Created: ${created}, Skipped: ${skipped}, Errors: ${errors}`)

    return NextResponse.json({
      success: true,
      total: allArticleUrls.length,
      created,
      skipped,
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
