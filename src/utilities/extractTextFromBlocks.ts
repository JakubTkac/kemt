import { extractTextFromLexical } from './extractTextFromLexical'

/**
 * Extracts plain text from a layout blocks array.
 * Recursively walks all block data and extracts text from any Lexical richText objects found.
 * Generic — works with any block type without block-specific code.
 */
export function extractTextFromBlocks(
  blocks: unknown[] | null | undefined,
  maxLength: number = 200,
): string {
  if (!blocks || !Array.isArray(blocks)) return ''
  const parts: string[] = []

  function walk(val: unknown): void {
    if (parts.join(' ').length >= maxLength) return

    if (Array.isArray(val)) {
      for (const item of val) walk(item)
    } else if (val !== null && typeof val === 'object') {
      if ('root' in (val as object)) {
        parts.push(extractTextFromLexical(val, maxLength))
      } else {
        for (const child of Object.values(val as Record<string, unknown>)) {
          walk(child)
        }
      }
    }
  }

  for (const block of blocks) walk(block)

  const text = parts.join(' ').trim()
  if (text.length <= maxLength) return text
  return text.substring(0, maxLength - 3) + '...'
}
