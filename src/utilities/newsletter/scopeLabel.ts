import type { Payload } from 'payload'
import type { Locale } from '@/i18n/config'

type Scope = 'article-all' | 'article-category' | 'event' | string

const DEFAULTS: Record<string, Record<'sk' | 'en', string>> = {
  'article-all': { sk: 'Všetky články', en: 'All articles' },
  'article-category': { sk: 'Kategória článkov', en: 'Article category' },
  'event-all': { sk: 'Všetky udalosti', en: 'All events' },
  event: { sk: 'Udalosť', en: 'Event' },
}

/** Returns a human-readable description of what the subscription covers. */
export async function resolveScopeLabel(
  payload: Payload,
  scope: Scope,
  target: { relationTo?: string; value?: string | number | null } | null | undefined,
  locale: Locale,
): Promise<{ scopeType: string; scopeLabel: string }> {
  const scopeType = DEFAULTS[scope]?.[locale] || DEFAULTS[scope]?.sk || scope

  if (!target?.relationTo || target.value == null) {
    return { scopeType, scopeLabel: scopeType }
  }

  try {
    const doc = await payload.findByID({
      collection: target.relationTo as 'events' | 'article-categories',
      id: target.value as number,
      locale,
      depth: 0,
    })
    const title =
      doc && typeof doc === 'object' && 'title' in doc && typeof doc.title === 'string'
        ? doc.title
        : null
    if (title) {
      return { scopeType, scopeLabel: `${scopeType}: ${title}` }
    }
  } catch {
    // fall through to default
  }

  return { scopeType, scopeLabel: scopeType }
}
