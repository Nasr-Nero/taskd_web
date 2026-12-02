import { cookies } from 'next/headers';
import { SESSION_COOKIE } from './constants';
import type { Role } from '@/types';

export interface Session {
  userId: string;
  role: Role;
}

/** Lecture de la session côté serveur. À brancher sur votre vrai système (JWT, NextAuth...). */
export function getSession(): Session | null {
  const raw = cookies().get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(decodeURIComponent(raw)) as Session;
  } catch {
    return null;
  }
}

export function serializeSession(session: Session) {
  return encodeURIComponent(JSON.stringify(session));
}
