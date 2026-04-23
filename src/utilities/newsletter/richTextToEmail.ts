type LexNode = {
  type?: string
  tag?: string
  format?: number | string
  text?: string
  url?: string
  fields?: { url?: string; linkType?: string; newTab?: boolean }
  children?: LexNode[]
  listType?: 'bullet' | 'number' | 'check'
  value?: number
}

const escape = (s: string): string =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const FORMAT_BOLD = 1
const FORMAT_ITALIC = 2
const FORMAT_STRIKETHROUGH = 4
const FORMAT_UNDERLINE = 8
const FORMAT_CODE = 16

function renderInline(node: LexNode): string {
  if (!node) return ''
  if (node.type === 'text' && typeof node.text === 'string') {
    let out = escape(node.text)
    const f = typeof node.format === 'number' ? node.format : 0
    if (f & FORMAT_CODE)
      out = `<code style="font-family:monospace;background:#f4f4f5;padding:1px 4px;border-radius:3px">${out}</code>`
    if (f & FORMAT_BOLD) out = `<strong>${out}</strong>`
    if (f & FORMAT_ITALIC) out = `<em>${out}</em>`
    if (f & FORMAT_UNDERLINE) out = `<span style="text-decoration:underline">${out}</span>`
    if (f & FORMAT_STRIKETHROUGH) out = `<s>${out}</s>`
    return out
  }
  if (node.type === 'link' || node.type === 'autolink') {
    const href = node.fields?.url || node.url || '#'
    const target = node.fields?.newTab ? ' target="_blank" rel="noopener noreferrer"' : ''
    const inner = (node.children || []).map(renderInline).join('')
    return `<a href="${escape(href)}"${target} style="color:#D8A42C;text-decoration:underline">${inner}</a>`
  }
  if (node.type === 'linebreak') return '<br>'
  if (Array.isArray(node.children)) return node.children.map(renderInline).join('')
  return ''
}

function renderBlock(node: LexNode): string {
  if (!node) return ''
  const kids = (node.children || []).map(renderInline).join('')
  switch (node.type) {
    case 'paragraph':
      if (!kids.trim()) return ''
      return `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#333">${kids}</p>`
    case 'heading': {
      const tag = node.tag || 'h2'
      const size: Record<string, string> = {
        h1: '26px',
        h2: '22px',
        h3: '18px',
        h4: '16px',
        h5: '14px',
        h6: '13px',
      }
      return `<${tag} style="margin:24px 0 12px;font-size:${size[tag] || '18px'};line-height:1.3;color:#111;font-weight:700">${kids}</${tag}>`
    }
    case 'quote':
      return `<blockquote style="margin:0 0 16px;padding:8px 16px;border-left:4px solid #D8A42C;color:#555;font-style:italic">${kids}</blockquote>`
    case 'list': {
      const tag = node.listType === 'number' ? 'ol' : 'ul'
      const items = (node.children || [])
        .map(
          (item) =>
            `<li style="margin:4px 0;font-size:16px;line-height:1.6;color:#333">${(item.children || []).map(renderInline).join('')}</li>`,
        )
        .join('')
      return `<${tag} style="margin:0 0 16px;padding-left:24px">${items}</${tag}>`
    }
    case 'horizontalrule':
      return '<hr style="border:none;border-top:1px solid #e4e4e7;margin:24px 0">'
    default:
      return kids ? `<div>${kids}</div>` : ''
  }
}

export function richTextToEmailHtml(content: unknown): string {
  if (!content || typeof content !== 'object') return ''
  const root = (content as { root?: LexNode }).root
  if (!root?.children) return ''
  return root.children.map(renderBlock).filter(Boolean).join('')
}

export function richTextToPlainText(content: unknown): string {
  if (!content || typeof content !== 'object') return ''
  const root = (content as { root?: LexNode }).root
  if (!root?.children) return ''

  const walk = (nodes: LexNode[]): string =>
    nodes
      .map((n) => {
        if (!n) return ''
        if (n.type === 'text') return n.text || ''
        if (n.type === 'linebreak') return '\n'
        if (n.type === 'list') {
          return (n.children || [])
            .map((item, i) => {
              const prefix = n.listType === 'number' ? `${i + 1}. ` : '- '
              return prefix + walk(item.children || [])
            })
            .join('\n')
        }
        const inner = walk(n.children || [])
        if (n.type === 'paragraph' || n.type === 'heading' || n.type === 'quote')
          return inner + '\n\n'
        return inner
      })
      .join('')

  return walk(root.children)
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}
