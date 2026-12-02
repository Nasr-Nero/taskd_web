'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { BackLink } from '@/components/layout/BackLink';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { signupSchema, type SignupValues } from '@/features/auth/schemas';
import { ROUTES } from '@/lib/constants';

export default function SignupPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignupValues>({ resolver: zodResolver(signupSchema) });

  // TODO: envoyer les valeurs à l'API d'inscription avant la redirection
  const onSubmit = async (_v: SignupValues) => router.push(ROUTES.completeProfile);

  return (
    <div>
      <BackLink />
      <h1 className="page-title mt-8 text-[34px]">Inscrivez-vous ici</h1>
      <p className="mt-2 max-w-[420px] text-xl leading-7 text-muted">Devenez l’un des incontournables dans votre domaine.</p>

      <div className="mt-6 grid items-center gap-10 md:grid-cols-2">
        <Image src="/images/illustrations/rocket.png" alt="" width={560} height={640} className="h-auto w-full max-w-[560px]" priority />
        <form onSubmit={handleSubmit(onSubmit)} className="card space-y-6 p-12" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Nom" autoComplete="family-name" error={errors.lastName?.message} {...register('lastName')} />
            <Input label="Prénoms" autoComplete="given-name" error={errors.firstName?.message} {...register('firstName')} />
          </div>
          <Input label="Téléphone" type="tel" autoComplete="tel" error={errors.phone?.message} {...register('phone')} />
          <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
          <Input label="Profession" error={errors.profession?.message} {...register('profession')} />
          <Input label="Mot de passe" type="password" autoComplete="new-password" error={errors.password?.message} {...register('password')} />
          <Button type="submit" className="w-[200px]" disabled={isSubmitting}>Continuer</Button>
          <p className="text-sm text-muted">Déjà inscrit ? <Link href={ROUTES.login} className="text-primary underline">Connectez-vous ici</Link></p>
        </form>
      </div>
    </div>
  );
}
