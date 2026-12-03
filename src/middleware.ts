import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';
import { routing } from './i18n/routing';

// "/" may redirect by cookie or Accept-Language. Every other path is served exactly as requested:
// no geo or Accept-Language redirects anywhere else (see the accessibility and languages spec).
const withDetection = createMiddleware(routing);
const withoutDetection = createMiddleware({ ...routing, localeDetection: false });

export default function middleware(request: NextRequest) {
  return request.nextUrl.pathname === '/' ? withDetection(request) : withoutDetection(request);
}

export const config = {
  // Skip API, Next internals, the embedded Sanity Studio and files with an extension.
  matcher: ['/((?!api|_next|_vercel|studio|.*\\..*).*)'],
};
