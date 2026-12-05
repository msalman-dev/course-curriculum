import { NextResponse, type NextRequest } from 'next/server';
import createIntlMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { isPathEnabled } from './lib/features';
import { isGuestOnlyPath, isProtectedPath } from './lib/authRoutes';

const intl = createIntlMiddleware(routing);

/**
 * Whether the auth cookie holds an unexpired JWT. The signature isn't checked here (the API
 * does that on every request); this only decides where to route the visitor.
 */
function hasSession(req: NextRequest): boolean {
  const token = req.cookies.get('token')?.value;
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]!.replace(/-/g, '+').replace(/_/g, '/')));
    return typeof payload.exp !== 'number' || payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

function splitLocale(pathname: string): { prefix: string; path: string } {
  const [, first, ...rest] = pathname.split('/');
  if (first && (routing.locales as readonly string[]).includes(first)) {
    return { prefix: `/${first}`, path: '/' + rest.join('/') };
  }
  return { prefix: '', path: pathname };
}

export default function proxy(req: NextRequest) {
  const { prefix, path } = splitLocale(req.nextUrl.pathname);

  // Pages of features that are off in this environment don't exist.
  if (!isPathEnabled(path)) {
    const url = req.nextUrl.clone();
    url.pathname = `${prefix || '/' + routing.defaultLocale}/not-found`;
    return NextResponse.rewrite(url, { status: 404 });
  }

  const signedIn = hasSession(req);
  if (isProtectedPath(path) && !signedIn) {
    const url = req.nextUrl.clone();
    url.pathname = `${prefix}/login`;
    url.search = `?next=${encodeURIComponent(path + req.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }
  if (isGuestOnlyPath(path) && signedIn) {
    const url = req.nextUrl.clone();
    url.pathname = `${prefix}/dashboard`;
    url.search = '';
    return NextResponse.redirect(url);
  }

  return intl(req);
}

export const config = {
  // Everything except the API/media proxies, Next internals and files with an extension.
  matcher: ['/((?!api|uploads|_next|_vercel|.*\\..*).*)'],
};
