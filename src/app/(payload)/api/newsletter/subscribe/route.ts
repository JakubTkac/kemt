import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { randomUUID } from 'crypto'
import { getServerSideURL } from '@/utilities/getURL'
import { sendConfirmationEmail } from '@/utilities/newsletter/sendConfirmation'
import { buildSubscriptionKey } from '@/collections/NewsletterSubscriptions'

type Scope = 'article-all' | 'article-category' | 'event' | 'event-all'

const ALLOWED_SCOPES: Scope[] = ['article-all', 'article-category', 'event', 'event-all']
const TARGET_COLLECTION: Record<Scope, 'events' | 'article-categories' | null> = {
  event: 'events',
  'article-category': 'article-categories',
  'article-all': null,
  'event-all': null,
}

// In-memory per-IP rate limit: 10 subscribe attempts per 10 minutes
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX = 10
const rateLimit = new Map<string, { count: number; resetAt: number }>()

function rateLimited(ip: string): boolean {
  const now = Date.now()

  // Opportunistic cleanup — prune expired entries so the map doesn't grow unbounded
  if (rateLimit.size > 500) {
    for (const [k, v] of rateLimit) {
      if (v.resetAt < now) rateLimit.delete(k)
    }
  }

  const entry = rateLimit.get(ip)
  if (!entry || entry.resetAt < now) {
    rateLimit.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > RATE_MAX
}

// Cooldown for resending confirmation email on an existing pending subscription.
// Blocks accidental/spam re-subscribes from firing extra emails.
const RESEND_COOLDOWN_MS = 10 * 60 * 1000

function isEmail(s: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= 254
}

type State = 'created' | 'resent' | 'already-confirmed' | 'throttled' | 'rate-limited' | 'invalid'

function respond(state: State): NextResponse {
  return NextResponse.json({ ok: true, state }, { status: 200 })
}

export async function POST(req: Request): Promise<NextResponse> {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'

  if (rateLimited(ip)) {
    return respond('rate-limited')
  }

  let body: {
    email?: string
    scope?: string
    targetId?: string | number
    locale?: string
    consent?: boolean
  }
  try {
    body = await req.json()
  } catch {
    return respond('invalid')
  }

  const email = (body.email || '').trim().toLowerCase()
  const scope = body.scope as Scope
  const locale = body.locale === 'en' ? 'en' : 'sk'

  if (!isEmail(email) || !ALLOWED_SCOPES.includes(scope) || !body.consent) {
    return respond('invalid')
  }

  const targetCollection = TARGET_COLLECTION[scope]
  if (targetCollection && !body.targetId) {
    return respond('invalid')
  }

  const subscriptionKey = buildSubscriptionKey({
    email,
    scope,
    locale,
    target: body.targetId ? { value: body.targetId } : null,
  })

  const payload = await getPayload({ config: configPromise })

  try {
    const existing = await payload.find({
      collection: 'newsletter-subscriptions',
      where: { subscriptionKey: { equals: subscriptionKey } },
      limit: 1,
      depth: 0,
    })

    if (existing.docs.length > 0) {
      const doc = existing.docs[0]

      if (doc.status === 'confirmed') {
        return respond('already-confirmed')
      }

      // Cooldown — prevents the same pending sub from triggering repeat emails
      if (doc.status === 'pending' && doc.updatedAt) {
        const lastUpdate = new Date(doc.updatedAt).getTime()
        if (Date.now() - lastUpdate < RESEND_COOLDOWN_MS) {
          return respond('throttled')
        }
      }

      // pending (outside cooldown) or unsubscribed → regenerate confirm token + resend email
      const confirmToken = randomUUID()
      const unsubscribeToken = doc.unsubscribeToken || randomUUID()
      const updated = await payload.update({
        collection: 'newsletter-subscriptions',
        id: doc.id,
        data: {
          status: 'pending',
          confirmToken,
          unsubscribeToken,
          consentIp: ip,
          consentUserAgent: req.headers.get('user-agent') || '',
        },
      })
      void sendConfirmationEmail(
        payload,
        {
          id: updated.id,
          email: updated.email!,
          confirmToken,
          unsubscribeToken,
          locale,
          scope,
          target: targetCollection && body.targetId
            ? { relationTo: targetCollection, value: body.targetId }
            : null,
        },
        getServerSideURL(),
      )
      return respond('resent')
    }

    const confirmToken = randomUUID()
    const unsubscribeToken = randomUUID()

    const created = await payload.create({
      collection: 'newsletter-subscriptions',
      data: {
        email,
        scope,
        locale,
        status: 'pending',
        confirmToken,
        unsubscribeToken,
        consentIp: ip,
        consentUserAgent: req.headers.get('user-agent') || '',
        ...(targetCollection && body.targetId
          ? { target: { relationTo: targetCollection, value: body.targetId as number } }
          : {}),
      },
    })

    void sendConfirmationEmail(
      payload,
      {
        id: created.id,
        email: created.email!,
        confirmToken,
        unsubscribeToken,
        locale,
        scope,
        target: targetCollection && body.targetId
          ? { relationTo: targetCollection, value: body.targetId }
          : null,
      },
      getServerSideURL(),
    )

    return respond('created')
  } catch (err) {
    payload.logger.error({ err }, '[newsletter] subscribe failed')
    return respond('invalid')
  }
}
