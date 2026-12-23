'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { BackLink } from '@/components/layout/BackLink';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/features/auth/hooks';
import { loginSchema, type LoginValues } from '@/features/auth/schemas';
import { getApiErrorMessage } from '@/lib/api-client';
import { ROUTES } from '@/lib/constants';

export default function LoginPage() {
  const { login, pending } = useAuth();
  const [error, setError] = useState('');
  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginValues) => {
    setError('');
    try {
      await login(values.identifier, values.password);
    } catch (loginError) {
      setError(getApiErrorMessage(loginError));
    }
  };

  return (
    <div>
      <BackLink />
      <h1 className="page-title mt-8 text-[34px]">Connectez-vous</h1>
      <p className="mt-2 max-w-[420px] text-xl leading-7 text-muted">Bienvenue ! Accédez maintenant à votre univers.</p>

      <div className="mt-6 grid items-center gap-10 md:grid-cols-2">
        <Image src="/images/illustrations/cloud.png" alt="" width={560} height={640} className="h-auto w-full max-w-[560px]" priority />
        <form onSubmit={handleSubmit(onSubmit)} className="card space-y-6 p-14" noValidate>
          <Input label="Nom d’utilisateur ou email" autoComplete="username" error={errors.identifier?.message} {...register('identifier')} />
          <Input label="Mot de passe" type="password" autoComplete="current-password" error={errors.password?.message} {...register('password')} />
          {error && <p role="alert" className="text-sm text-danger">{error}</p>}
          <Button type="submit" className="w-[200px]" disabled={pending}>{pending ? 'Connexion…' : 'Se connecter'}</Button>
          <p className="text-sm text-muted">Pas encore inscrit ? <Link href={ROUTES.signup} className="text-primary underline">Inscrivez-vous ici</Link></p>
        </form>
      </div>
    </div>
  );
}
