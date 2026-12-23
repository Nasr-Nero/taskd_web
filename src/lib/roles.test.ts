import { describe, expect, it } from 'vitest';
import { roleFromBackend } from './roles';

describe('US-32 Correspondance des rôles backend', () => {
  it('Given a client backend role, When it is mapped, Then it becomes delegueur', () => {
    const backendRole = 'CLIENT' as const;

    const result = roleFromBackend(backendRole);

    expect(result).toBe('delegueur');
  });

  it('Given a provider backend role, When it is mapped, Then it becomes collaborateur', () => {
    const backendRole = 'PROVIDER' as const;

    const result = roleFromBackend(backendRole);

    expect(result).toBe('collaborateur');
  });
});
