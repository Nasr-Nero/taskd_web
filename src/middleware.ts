import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE } from '@/lib/constants';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const raw = req.cookies.get(SESSION_COOKIE)?.value;

  let role: string | null = null;
  if (raw) {
    try {
      role = JSON.parse(decodeURIComponent(raw)).role;
    } catch {
      role = null;
    }
  }

  const isDelegueur = pathname.startsWith('/delegueur');
  const isCollaborateur = pathname.startsWith('/collaborateur');

  if ((isDelegueur || isCollaborateur) && !role) {
    const url = req.nextUrl.clone();
    url.pathname = '/connexion';
    return NextResponse.redirect(url);
  }
  if (isDelegueur && role !== 'delegueur') {
    return NextResponse.redirect(new URL('/collaborateur/offres', req.url));
  }
  if (isCollaborateur && role !== 'collaborateur') {
    return NextResponse.redirect(new URL('/delegueur/mes-offres', req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ['/delegueur/:path*', '/collaborateur/:path*'] };
