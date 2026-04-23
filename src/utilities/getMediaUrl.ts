export const getMediaAlt = (media: { alt?: string | null; filename?: string | null }): string => {
  if (media.alt) return media.alt
  if (media.filename) {
    return media.filename
      .replace(/\.[^.]+$/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  }
  return ''
}

const appendCacheTag = (url: string, cacheTag?: string | null): string => {
  if (!cacheTag) return url
  const encodedCacheTag = encodeURIComponent(cacheTag)
  const separator = url.includes('?') ? '&' : '?'
  return `${url}${separator}${encodedCacheTag}`
}

type MediaSizes = Record<string, { url?: string | null } | undefined>

export const getMediaSizeUrl = (
  media: { url?: string | null; updatedAt?: string | null; sizes?: MediaSizes | null },
  preferred: string[],
): string => {
  if (media.sizes) {
    for (const name of preferred) {
      const sizeUrl = media.sizes[name]?.url
      if (sizeUrl) return getMediaUrl(sizeUrl, media.updatedAt)
    }
  }
  return getMediaUrl(media.url, media.updatedAt)
}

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
