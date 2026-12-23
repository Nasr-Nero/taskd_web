'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { BudgetRange } from '@/components/task-form/BudgetRange';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { offerSchema } from '@/features/offers/schemas';
import { ROUTES } from '@/lib/constants';
import { useOfferDraft } from '@/store/offer-draft';

export default function NewOfferPage() {
  const router = useRouter();
  const { name, city, currency, min, max, set } = useOfferDraft();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const submit = () => {
    const r = offerSchema.safeParse({ name, city, currency, min, max });
    if (!r.success) return setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
    router.push(ROUTES.newTask.info);
  };

  return (
    <section className="page-container pt-16">
      <div className="text-center">
        <h1 className="font-display text-[34px] font-extrabold text-ink">Associez une ou plusieurs tâches</h1>
        <p className="mx-auto mt-3 max-w-[680px] text-2xl leading-8 text-muted">Donnez un nom à votre offre et fixez son budget général.</p>
      </div>
      <div className="mt-16 grid items-center gap-10 md:grid-cols-2">
        <div className="mx-auto w-full max-w-[550px] space-y-8">
          <Input label="Nom de l’offre" value={name} error={errors.name} onChange={(e) => set({ name: e.target.value })} />
          <Input label="Ville" value={city} error={errors.city} onChange={(e) => set({ city: e.target.value })} />
          <BudgetRange stacked label="Budget général" currency={currency} min={min} max={max} error={errors.max}
            onChange={(v) => set(v)} />
          <Button className="ml-auto flex w-[260px]" onClick={submit}>Ajouter une tâche</Button>
        </div>
        <Image src="/images/illustrations/desk.png" alt="" width={700} height={600} className="h-auto w-full" />
      </div>
    </section>
  );
}
