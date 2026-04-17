import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

/**
 * Bulk-unsubscribes every active subscription sharing the email address
 * of the row identified by the provided unsubscribeToken.
 * Authorization: the token itself — only someone with access to the email inbox has it.
 */
export async function POST(req: Request): Promise<NextResponse> {
  let body: { token?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
  }

  const token = body.token
  if (!token) {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
  }

  const payload = await getPayload({ config: configPromise })

  try {
    const { docs } = await payload.find({
      collection: 'newsletter-subscriptions',
      where: { unsubscribeToken: { equals: token } },
      limit: 1,
      depth: 0,
    })

    if (docs.length === 0) {
      return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
    }

    const email = (docs[0].email || '').trim().toLowerCase()
    if (!email) {
      return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 })
    }

    const nowIso = new Date().toISOString()
    const targets = await payload.find({
      collection: 'newsletter-subscriptions',
      where: {
        and: [
          { email: { equals: email } },
          { status: { not_equals: 'unsubscribed' } },
        ],
      },
      limit: 1000,
      depth: 0,
      pagination: false,
    })

    let count = 0
    for (const sub of targets.docs) {
      await payload.update({
        collection: 'newsletter-subscriptions',
        id: sub.id,
        data: {
          status: 'unsubscribed',
          unsubscribedAt: nowIso,
        },
      })
      count += 1
    }

    return NextResponse.json({ ok: true, count })
  } catch (err) {
    payload.logger.error({ err }, '[newsletter] unsubscribe-all failed')
    return NextResponse.json({ ok: false, error: 'server' }, { status: 500 })
  }
}
