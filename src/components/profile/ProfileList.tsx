'use client';

import { ArrowRight, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/lib/constants';
import type { ProfileEntry } from '@/types';

export function ProfileList() {
  const [profiles, setProfiles] = useState<ProfileEntry[]>([
    { id: '1', title: 'Expert en sécurité informatique' },
    { id: '2', title: 'Informaticien réseau' },
  ]);

  return (
    <div className="card p-14">
      <ul className="space-y-4">
        {profiles.map((p, i) => (
          <li key={p.id}>
            <Link href={`${ROUTES.createCv}?profil=${p.id}`} className="flex h-[87px] items-stretch overflow-hidden rounded-lg bg-[#F6FAFE] hover:bg-primary-soft">
              <span className="flex w-[42px] items-center justify-center bg-[#D6EEFC] font-display text-lg font-bold text-primary">{i + 1}</span>
              <span className="flex flex-1 items-center justify-between px-5 font-display text-xl font-bold text-ink">{p.title}<ArrowRight className="h-5 w-5" /></span>
            </Link>
          </li>
        ))}
      </ul>
      <Button variant="outline" size="sm" className="mt-8"
        onClick={() => setProfiles((l) => [...l, { id: String(l.length + 1), title: 'Nouveau profil' }])}>
        <PlusCircle className="h-4 w-4" /> Ajouter un profil
      </Button>
      <div className="mt-24 flex gap-5">
        <Button href={ROUTES.signup} variant="outline" full>Précédent</Button>
        <Button href={ROUTES.collaborateur.offers} full>Suivant</Button>
      </div>
    </div>
  );
}
