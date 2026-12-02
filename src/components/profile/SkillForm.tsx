'use client';

import { PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

interface SkillValue { id: string; name: string; description: string }
const blank = (): SkillValue => ({ id: crypto.randomUUID(), name: '', description: '' });

export function SkillForm() {
  const [items, setItems] = useState<SkillValue[]>([blank()]);
  const patch = (id: string, p: Partial<SkillValue>) => setItems((l) => l.map((x) => (x.id === id ? { ...x, ...p } : x)));

  return (
    <section className="card p-10">
      <h2 className="font-display text-2xl font-bold">Compétences</h2>
      <div className="mt-8 space-y-6">
        {items.map((s) => (
          <div key={s.id} className="space-y-6 rounded-lg border border-line p-6">
            <Input label="Nom de la compétence" value={s.name} onChange={(e) => patch(s.id, { name: e.target.value })} />
            <Textarea label="Description" className="min-h-[155px]" value={s.description} onChange={(e) => patch(s.id, { description: e.target.value })} />
          </div>
        ))}
      </div>
      <Button variant="outline" size="sm" className="mt-6" onClick={() => setItems((l) => [...l, blank()])}>
        <PlusCircle className="h-4 w-4" /> Ajouter une compétence
      </Button>
    </section>
  );
}
