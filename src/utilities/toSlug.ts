export function toSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function payloadSlugify({ valueToSlugify }: { valueToSlugify?: unknown }): string | undefined {
  if (valueToSlugify == null) return undefined
  return toSlug(String(valueToSlugify))
}
