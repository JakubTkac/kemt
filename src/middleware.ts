import { NextRequest, NextResponse } from 'next/server'
import { locales, defaultLocale, type Locale } from './i18n/config'

// map English archive paths to the actual filesystem route
const archiveRewrites: Record<string, string> = {
  subjects: 'predmety',
  contacts: 'kontakty',
  articles: 'clanky',
  events: 'udalosti',
}
export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname
  const cookieOptions = {
    path: '/',
    maxAge: 31536000,
    sameSite: 'lax' as const,
    secure: request.nextUrl.protocol === 'https:',
  }

  // Skip admin, api, static files
  if (
    pathname.startsWith('/admin') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.includes('.')
  ) {
    return NextResponse.next()
  }

  const pathnameLocale = locales.find(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  )
  if (pathnameLocale) {
    // sync the locale cookie to match the URL locale
    const currentCookie = request.cookies.get('locale')?.value
    const needsCookieUpdate = currentCookie !== pathnameLocale

    // rewrite localized archive paths to filesystem routes
    const archiveMatch = pathname.match(
      new RegExp(`^/${pathnameLocale}/archive/(${Object.keys(archiveRewrites).join('|')})(/.*)?\$`),
    )
    if (archiveMatch) {
      const fsSegment = archiveRewrites[archiveMatch[1]]
      const rest = archiveMatch[2] || ''
      const url = request.nextUrl.clone()
      url.pathname = `/${pathnameLocale}/archive/${fsSegment}${rest}`
      const response = NextResponse.rewrite(url)
      if (needsCookieUpdate) {
        response.cookies.set('locale', pathnameLocale, cookieOptions)
      }
      return response
    }

    const response = NextResponse.next()
    if (needsCookieUpdate) {
      response.cookies.set('locale', pathnameLocale, cookieOptions)
    }
    return response
  }

  // get locale from cookie
  const localeCookie = request.cookies.get('locale')?.value as Locale | undefined
  const locale = localeCookie && locales.includes(localeCookie) ? localeCookie : defaultLocale

  // return NextResponse.rewrite(new URL(`/${locale}${pathname}`, request.url))
  return NextResponse.redirect(new URL(`/${locale}${pathname}`, request.url))
}

export const config = {
  matcher: ['/((?!_next|admin|api|.*\\..*).*)'],
}
