import { NextResponse, type NextRequest } from 'next/server';
import { SESSION_COOKIE } from '@/lib/constants';

function roleFromToken(token: string | undefined): string | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
    const payload = JSON.parse(atob(padded)) as { role?: string; exp?: number };
    if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) return null;
    if (payload.role === 'CLIENT') return 'delegueur';
    if (payload.role === 'PROVIDER') return 'collaborateur';
    return null;
  } catch {
    return null;
  }
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const raw = req.cookies.get(SESSION_COOKIE)?.value;
  const role = roleFromToken(raw);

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
