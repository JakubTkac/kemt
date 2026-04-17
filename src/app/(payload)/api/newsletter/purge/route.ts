import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { headers as nextHeaders } from 'next/headers'

/**
 * Removes stale subscriptions:
 *   - pending older than 7 days (never confirmed)
 *   - unsubscribed older than 2 years
 * Auth: authenticated admin OR Bearer CRON_SECRET (for scheduled invocation).
 */
export async function POST(): Promise<NextResponse> {
  const payload = await getPayload({ config: configPromise })

  const hdrs = await nextHeaders()
  const auth = hdrs.get('authorization')
  const cronSecret = process.env.CRON_SECRET
  const isCron = cronSecret && auth === `Bearer ${cronSecret}`

  if (!isCron) {
    try {
      const me = await payload.auth({ headers: hdrs })
      if (!me?.user) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
    } catch {
      return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
    }
  }

  const now = Date.now()
  const sevenDaysAgo = new Date(now - 7 * 24 * 60 * 60 * 1000).toISOString()
  const twoYearsAgo = new Date(now - 2 * 365 * 24 * 60 * 60 * 1000).toISOString()

  try {
    const stalePending = await payload.delete({
      collection: 'newsletter-subscriptions',
      where: {
        and: [
          { status: { equals: 'pending' } },
          { createdAt: { less_than: sevenDaysAgo } },
        ],
      },
    })

    const staleUnsub = await payload.delete({
      collection: 'newsletter-subscriptions',
      where: {
        and: [
          { status: { equals: 'unsubscribed' } },
          { unsubscribedAt: { less_than: twoYearsAgo } },
        ],
      },
    })

    return NextResponse.json({
      ok: true,
      removedPending: stalePending.docs.length,
      removedUnsubscribed: staleUnsub.docs.length,
    })
  } catch (err) {
    payload.logger.error({ err }, '[newsletter] purge failed')
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
