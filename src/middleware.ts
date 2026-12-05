import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, routing } from './i18n/routing';

// "/" may redirect by cookie or Accept-Language. Every other path is served exactly as requested:
// no geo or Accept-Language redirects anywhere else (see the accessibility and languages spec).
const withDetection = createMiddleware(routing);
const withoutDetection = createMiddleware({ ...routing, localeDetection: false });

/** The production deployment's own vercel.app host serves a full copy of the site: send it home. */
const VERCEL_HOST = 'coconutos-web.vercel.app';
const CANONICAL_ORIGIN = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.coconutos.app').replace(
  /\/$/,
  '',
);

export default function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (request.headers.get('host') === VERCEL_HOST && process.env.VERCEL_ENV === 'production') {
    return NextResponse.redirect(`${CANONICAL_ORIGIN}${pathname}${search}`, 308);
  }
  const response = pathname === '/' ? withDetection(request) : withoutDetection(request);
  // "/en/…" always becomes "/…" (English has no prefix). next-intl answers 307; this move is
  // permanent, so say 308 and search engines fold any /en links into the real URL.
  const prefix = `/${defaultLocale}`;
  if (
    response.status === 307 &&
    (pathname === prefix || pathname.startsWith(`${prefix}/`))
  ) {
    const location = response.headers.get('location');
    if (location) {
      const permanent = NextResponse.redirect(new URL(location, request.url), 308);
      const cookie = response.headers.get('set-cookie');
      if (cookie) permanent.headers.set('set-cookie', cookie);
      return permanent;
    }
  }
  return response;
}

export const config = {
  // Skip API, Next internals, the embedded Sanity Studio and files with an extension.
  matcher: ['/((?!api|_next|_vercel|studio|.*\\..*).*)'],
};
