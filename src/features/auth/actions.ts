'use server';

import { cookies } from 'next/headers';
import { SESSION_COOKIE } from '@/lib/constants';
import { serializeSession } from '@/lib/auth';
import type { Role } from '@/types';

/** Mock : à remplacer par un appel à votre API d'authentification. */
export async function loginAction(_identifier: string, _password: string, role: Role = 'delegueur') {
  cookies().set(SESSION_COOKIE, serializeSession({ userId: 'u1', role }), { httpOnly: false, path: '/', maxAge: 60 * 60 * 24 * 7 });
  return { role };
}

export async function logoutAction() {
  cookies().delete(SESSION_COOKIE);
}
