import { richTextToEmailHtml, richTextToPlainText } from './richTextToEmail'

export type EmailVars = Record<string, string | undefined>

export function interpolate(template: string, vars: EmailVars): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? '')
}

function interpolateRichText(content: unknown, vars: EmailVars): unknown {
  if (!content || typeof content !== 'object') return content
  return JSON.parse(
    JSON.stringify(content).replace(/\{\{(\w+)\}\}/g, (m, key) => {
      const v = vars[key]
      return v === undefined ? m : String(v).replace(/"/g, '\\"')
    }),
  )
}

export interface RenderEmailInput {
  siteName: string
  previewText?: string
  introRichText?: unknown
  ctaUrl?: string
  ctaLabel?: string
  footerRichText?: unknown
  unsubscribeUrl?: string
  unsubscribeLabel?: string
  brandColor?: string
  vars?: EmailVars
}

export interface RenderedEmail {
  html: string
  text: string
}

export function renderEmail(input: RenderEmailInput): RenderedEmail {
  const {
    siteName,
    previewText,
    introRichText,
    ctaUrl,
    ctaLabel,
    footerRichText,
    unsubscribeUrl,
    unsubscribeLabel,
    brandColor = '#EAAA00',
    vars = {},
  } = input

  const introInterpolated = introRichText ? interpolateRichText(introRichText, vars) : null
  const footerInterpolated = footerRichText ? interpolateRichText(footerRichText, vars) : null

  const introHtml = introInterpolated ? richTextToEmailHtml(introInterpolated) : ''
  const footerHtml = footerInterpolated ? richTextToEmailHtml(footerInterpolated) : ''

  const ctaHtml =
    ctaUrl && ctaLabel
      ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0">
          <tr><td align="center" bgcolor="${brandColor}" style="border-radius:4px">
            <a href="${ctaUrl}" style="display:inline-block;padding:12px 24px;color:#111;font-weight:700;font-size:16px;text-decoration:none;font-family:system-ui,sans-serif">${interpolate(ctaLabel, vars)}</a>
          </td></tr>
        </table>`
      : ''

  const unsubHtml =
    unsubscribeUrl && unsubscribeLabel
      ? `<p style="margin:16px 0 0;font-size:12px;color:#888">
          <a href="${unsubscribeUrl}" style="color:#888;text-decoration:underline">${unsubscribeLabel}</a>
        </p>`
      : ''

  const preview = previewText
    ? `<div style="display:none;max-height:0;overflow:hidden;font-size:1px;line-height:1px;color:#fff">${interpolate(previewText, vars)}</div>`
    : ''

  const html = `<!DOCTYPE html>
<html lang="sk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${siteName}</title></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#333">
${preview}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#f4f4f5;padding:24px 12px">
  <tr><td align="center">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="600" style="max-width:600px;width:100%;background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.08)">
      <tr><td style="background:${brandColor};padding:16px 24px">
        <div style="font-size:18px;font-weight:700;color:#111">${siteName}</div>
      </td></tr>
      <tr><td style="padding:24px">
        ${introHtml}
        ${ctaHtml}
        ${footerHtml ? `<div style="margin-top:24px;padding-top:16px;border-top:1px solid #e4e4e7;font-size:14px;color:#555">${footerHtml}</div>` : ''}
        ${unsubHtml}
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`

  const textParts: string[] = [siteName, '='.repeat(Math.min(siteName.length, 60))]
  if (introInterpolated) textParts.push('', richTextToPlainText(introInterpolated))
  if (ctaUrl && ctaLabel) textParts.push('', `${interpolate(ctaLabel, vars)}: ${ctaUrl}`)
  if (footerInterpolated) textParts.push('', '---', richTextToPlainText(footerInterpolated))
  if (unsubscribeUrl && unsubscribeLabel)
    textParts.push('', `${unsubscribeLabel}: ${unsubscribeUrl}`)

  return { html, text: textParts.join('\n').trim() }
}
