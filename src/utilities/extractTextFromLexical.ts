/**
 * Recursively extracts plain text from a Lexical editor state JSON.
 * Used to generate article excerpts from rich text content.
 */
export function extractTextFromLexical(content: unknown, maxLength: number = 200): string {
  if (!content || typeof content !== 'object') return ''
  const root = (content as Record<string, unknown>).root as Record<string, unknown> | undefined
  if (!root?.children || !Array.isArray(root.children)) return ''

  let text = ''

  function walk(nodes: unknown[]) {
    for (const node of nodes) {
      if (text.length >= maxLength) break
      if (!node || typeof node !== 'object') continue
      const n = node as Record<string, unknown>
      if (n.type === 'text' && typeof n.text === 'string') {
        text += n.text
      }
      if (Array.isArray(n.children)) {
        walk(n.children)
        text += ' '
      }
    }
  }

  walk(root.children as unknown[])
  const trimmed = text.trim()
  if (trimmed.length <= maxLength) return trimmed
  return trimmed.substring(0, maxLength) + '...'
}
