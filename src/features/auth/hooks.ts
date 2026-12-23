'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { api } from '@/lib/api-client';
import { roleFromBackend } from '@/lib/roles';
import { ROUTES } from '@/lib/constants';
import type { Role } from '@/types';

interface AuthResponse {
  user: { id: number; email: string; role: 'CLIENT' | 'PROVIDER' };
}

export function useAuth() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  const login = async (identifier: string, password: string) => {
    setPending(true);
    try {
      const response = await api.post<AuthResponse>('/auth/login', { identifier, password });
      const role = roleFromBackend(response.user.role);
      router.push(role === 'delegueur' ? ROUTES.delegueur.offers : ROUTES.collaborateur.offers);
    } finally {
      setPending(false);
    }
  };

  const logout = async () => {
    setPending(true);
    try {
      await api.post('/auth/logout', {});
      router.push(ROUTES.home);
    } finally {
      setPending(false);
    }
  };

  return { login, logout, pending };
}

export type AuthRole = Role;
