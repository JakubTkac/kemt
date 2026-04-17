import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { getServerSideURL } from '@/utilities/getURL'

export async function GET(req: Request): Promise<NextResponse> {
  const url = new URL(req.url)
  const token = url.searchParams.get('token')
  const siteUrl = getServerSideURL()

  if (!token) {
    return NextResponse.redirect(`${siteUrl}/sk/newsletter/chyba`)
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
      return NextResponse.redirect(`${siteUrl}/sk/newsletter/chyba`)
    }

    const sub = docs[0]
    const locale = sub.locale === 'en' ? 'en' : 'sk'

    if (sub.status !== 'unsubscribed') {
      await payload.update({
        collection: 'newsletter-subscriptions',
        id: sub.id,
        data: {
          status: 'unsubscribed',
          unsubscribedAt: new Date().toISOString(),
        },
      })
    }

    // Pass the token through so the success page can offer "unsubscribe from all"
    return NextResponse.redirect(
      `${siteUrl}/${locale}/newsletter/odhlasene?token=${encodeURIComponent(token)}`,
    )
  } catch (err) {
    payload.logger.error({ err }, '[newsletter] unsubscribe failed')
    return NextResponse.redirect(`${siteUrl}/sk/newsletter/chyba`)
  }
}
