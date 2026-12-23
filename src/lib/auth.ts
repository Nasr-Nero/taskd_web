import { cookies } from 'next/headers';
import { SESSION_COOKIE } from './constants';
import type { Role } from '@/types';

export interface Session {
  userId: string;
  role: Role;
}

interface JwtPayload {
  sub?: number;
  email?: string;
  role?: 'CLIENT' | 'PROVIDER';
  exp?: number;
}

function decodeTokenPayload(token: string): JwtPayload | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=');
    const payload = JSON.parse(Buffer.from(padded, 'base64').toString('utf8')) as JwtPayload;
    if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

/** Lecture de la session côté serveur à partir du cookie JWT posé par le backend. */
export function getSession(): Session | null {
  const raw = cookies().get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  const payload = decodeTokenPayload(raw);
  if (!payload || typeof payload.sub !== 'number' || !payload.role) return null;
  return {
    userId: String(payload.sub),
    role: payload.role === 'CLIENT' ? 'delegueur' : 'collaborateur',
  };
}
