/**
 * Returns alt text for a media resource, falling back to a cleaned-up filename.
 */
export const getMediaAlt = (media: { alt?: string | null; filename?: string | null }): string => {
  if (media.alt) return media.alt
  if (media.filename) {
    return media.filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()
  }
  return ''
}

const appendCacheTag = (url: string, cacheTag?: string | null): string => {
  if (!cacheTag) return url

  const encodedCacheTag = encodeURIComponent(cacheTag)
  const separator = url.includes('?') ? '&' : '?'

  return `${url}${separator}${encodedCacheTag}`
}

/**
 * Normalizes media URLs for Next.js image optimization.
 * Local CMS assets are converted to relative paths so stale stored origins
 * do not cause `/_next/image` 400 responses after deploys or rebuilds.
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''

  if (url.startsWith('http://') || url.startsWith('https://')) {
    try {
      const parsedUrl = new URL(url)
      const isLocalMediaPath =
        parsedUrl.pathname.startsWith('/media/') ||
        parsedUrl.pathname.startsWith('/api/media/file/')

      if (isLocalMediaPath) {
        return appendCacheTag(`${parsedUrl.pathname}${parsedUrl.search}`, cacheTag)
      }
    } catch {
      return appendCacheTag(url, cacheTag)
    }

    return appendCacheTag(url, cacheTag)
  }

  return appendCacheTag(url, cacheTag)
}
