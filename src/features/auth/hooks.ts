'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { loginAction, logoutAction } from './actions';
import { ROUTES } from '@/lib/constants';
import type { Role } from '@/types';

export function useAuth() {
  const router = useRouter();
  const [pending, start] = useTransition();

  const login = (identifier: string, password: string, role: Role) =>
    start(async () => {
      const res = await loginAction(identifier, password, role);
      router.push(res.role === 'delegueur' ? ROUTES.delegueur.offers : ROUTES.collaborateur.offers);
    });

  const logout = () =>
    start(async () => {
      await logoutAction();
      router.push(ROUTES.home);
    });

  return { login, logout, pending };
}
