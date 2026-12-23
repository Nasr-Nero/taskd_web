import type { Role } from '@/types';

export function roleFromBackend(role: 'CLIENT' | 'PROVIDER'): Role {
  return role === 'CLIENT' ? 'delegueur' : 'collaborateur';
}
