'use client';

import { useState } from 'react';
import { Select } from '@/components/ui/Select';
import { Tag } from '@/components/ui/Tag';
import { LEVELS, SKILLS } from '@/lib/constants';
import { formatBudget } from '@/lib/utils';
import { useTaskForm } from '@/store/task-form';
import { BudgetRange } from './BudgetRange';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/lib/constants';
import { taskSkillsSchema } from '@/features/tasks/schemas';
import type { Level } from '@/types';

export function SkillsForm() {
  const router = useRouter();
  const { skills, toggleSkill, level, currency, min, max, setField } = useTaskForm();
  const [error, setError] = useState('');
  const suggestions = SKILLS.filter((s) => !skills.includes(s)).slice(0, 7);

  const next = () => {
    const r = taskSkillsSchema.safeParse({ skills, min, max });
    if (!r.success) return setError(r.error.issues[0].message);
    router.push(ROUTES.newTask.tests);
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="mb-2 font-display text-base font-bold text-navy">Compétences recherchées</p>
        <div className="flex min-h-[50px] flex-wrap items-center gap-2 rounded-lg border border-primary bg-white p-2">
          {skills.map((s) => <Tag key={s} variant="selected" onRemove={() => toggleSkill(s)}>{s}</Tag>)}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((s) => <Tag key={s} onClick={() => toggleSkill(s)}>{s}</Tag>)}
        </div>
        {error && <p role="alert" className="mt-2 text-sm text-danger">{error}</p>}
      </div>

      <Select label="Niveau" options={LEVELS} value={level} onChange={(e) => setField('level', e.target.value as Level)} />

      <BudgetRange currency={currency} min={min} max={max}
        onChange={(v) => { setField('currency', v.currency); setField('min', v.min); setField('max', v.max); }} />

      <div className="flex items-end justify-between border-b border-line pb-3">
        <span className="font-display text-lg text-muted">Plage du budget</span>
        <strong className="font-display text-2xl text-navy">{formatBudget({ currency, min, max })}</strong>
      </div>

      <div className="flex gap-5">
        <Button variant="outline" full onClick={() => router.push(ROUTES.newTask.attachments)}>Précédent</Button>
        <Button full onClick={next}>Suivant</Button>
      </div>
    </div>
  );
}
