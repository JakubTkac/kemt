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

/**
 * Processes media resource URL to ensure proper formatting
 * @param url The original URL from the resource
 * @param cacheTag Optional cache tag to append to the URL
 * @returns Properly formatted URL with cache tag if provided
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''

  if (cacheTag && cacheTag !== '') {
    cacheTag = encodeURIComponent(cacheTag)
  }

  // Check if URL already has http/https protocol
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return cacheTag ? `${url}?${cacheTag}` : url
  }

  // Relative URLs (starting with /) work as-is — no need to prepend hostname
  return cacheTag ? `${url}?${cacheTag}` : url
}
