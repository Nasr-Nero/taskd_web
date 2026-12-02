'use client';

import { useState } from 'react';
import { BackLink } from '@/components/layout/BackLink';
import { ExperienceForm } from '@/components/profile/ExperienceForm';
import { SkillForm } from '@/components/profile/SkillForm';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export default function CreateCvPage() {
  const [role, setRole] = useState('');
  const [bio, setBio] = useState('');
  const [saved, setSaved] = useState(false);

  // TODO: useSaveCv().mutate({ role, bio, experiences, skills })
  return (
    <div>
      <BackLink />
      <h1 className="page-title mt-8 text-[34px]">Créer votre CV</h1>
      <p className="mt-2 max-w-[440px] text-xl leading-7 text-muted">Un CV complet vous permet de vous positionner auprès d’un délégueur de tâche.</p>

      <div className="mx-auto mt-10 max-w-[617px]">
        <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Entrez votre fonction" aria-label="Fonction"
          className="h-[50px] w-full rounded-lg border border-line bg-white px-5 text-sm focus:border-primary focus:outline-none" />
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_486px]">
        <div className="space-y-8"><ExperienceForm /><SkillForm /></div>
        <div className="space-y-6">
          <section className="card p-10">
            <h2 className="font-display text-2xl font-bold">Biographie</h2>
            <Textarea aria-label="Biographie" className="mt-6 min-h-[172px]" value={bio} onChange={(e) => setBio(e.target.value)} />
          </section>
          <Button className="w-[254px]" onClick={() => setSaved(true)}>Enregistrer</Button>
          {saved && <p role="status" className="text-sm text-success">Profil enregistré.</p>}
        </div>
      </div>
    </div>
  );
}
