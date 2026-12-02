'use client';

import { PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';

const MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
const YEARS = Array.from({ length: 30 }, (_, i) => String(new Date().getFullYear() - i));

export interface ExperienceValue { id: string; name: string; fromMonth: string; fromYear: string; toMonth: string; toYear: string; activity: string }
const blank = (): ExperienceValue => ({ id: crypto.randomUUID(), name: '', fromMonth: MONTHS[0], fromYear: YEARS[0], toMonth: MONTHS[0], toYear: YEARS[0], activity: '' });

export function ExperienceForm({ onChange }: { onChange?: (v: ExperienceValue[]) => void }) {
  const [items, setItems] = useState<ExperienceValue[]>([blank()]);
  const patch = (id: string, p: Partial<ExperienceValue>) => {
    const next = items.map((x) => (x.id === id ? { ...x, ...p } : x));
    setItems(next); onChange?.(next);
  };

  return (
    <section className="card p-10">
      <h2 className="font-display text-2xl font-bold">Expérience</h2>
      <div className="mt-8 space-y-6">
        {items.map((e) => (
          <div key={e.id} className="space-y-6 rounded-lg border border-line p-6">
            <Input label="Nom de l’expérience" value={e.name} onChange={(ev) => patch(e.id, { name: ev.target.value })} />
            <div className="grid gap-6 md:grid-cols-2">
              <div><p className="mb-2 font-display font-bold text-navy">Début</p>
                <div className="flex gap-3"><Select aria-label="Mois de début" options={MONTHS} value={e.fromMonth} onChange={(ev) => patch(e.id, { fromMonth: ev.target.value })} />
                  <Select aria-label="Année de début" options={YEARS} value={e.fromYear} onChange={(ev) => patch(e.id, { fromYear: ev.target.value })} /></div></div>
              <div><p className="mb-2 font-display font-bold text-navy">Fin</p>
                <div className="flex gap-3"><Select aria-label="Mois de fin" options={MONTHS} value={e.toMonth} onChange={(ev) => patch(e.id, { toMonth: ev.target.value })} />
                  <Select aria-label="Année de fin" options={YEARS} value={e.toYear} onChange={(ev) => patch(e.id, { toYear: ev.target.value })} /></div></div>
            </div>
            <Textarea label="Activité" className="min-h-[155px]" value={e.activity} onChange={(ev) => patch(e.id, { activity: ev.target.value })} />
          </div>
        ))}
      </div>
      <Button variant="outline" size="sm" className="mt-6" onClick={() => setItems((l) => [...l, blank()])}>
        <PlusCircle className="h-4 w-4" /> Ajouter une expérience
      </Button>
    </section>
  );
}
