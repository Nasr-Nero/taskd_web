'use client';

import { PlusCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import type { QuizQuestion } from '@/types';

type Props = { question: QuizQuestion; onChange: (q: QuizQuestion) => void };

export function QuestionEditor({ question, onChange }: Props) {
  const setOption = (id: string, patch: Partial<QuizQuestion['options'][number]>) =>
    onChange({ ...question, options: question.options.map((o) => (o.id === id ? { ...o, ...patch } : o)) });

  return (
    <div className="min-h-[490px] rounded-lg bg-surface p-6">
      <div className="flex gap-4">
        <input
          value={question.prompt} onChange={(e) => onChange({ ...question, prompt: e.target.value })}
          placeholder="Saisissez votre question" aria-label="Question"
          className="h-[50px] flex-1 rounded-lg border border-line bg-white px-5 text-sm focus:border-primary focus:outline-none"
        />
        <Button variant="secondary" size="sm" className="h-[50px]"
          onClick={() => onChange({ ...question, options: [...question.options, { id: crypto.randomUUID(), label: '' }] })}>
          <PlusCircle className="h-4 w-4" /> Option
        </Button>
      </div>

      <p className="mb-4 mt-8 font-display text-sm font-bold">Correcte</p>
      <ul className="space-y-5">
        {question.options.map((o, i) => (
          <li key={o.id} className="flex items-center gap-4">
            <Checkbox checked={!!o.correct} onChange={(v) => setOption(o.id, { correct: v })} label={`Réponse ${i + 1} correcte`} />
            <input
              value={o.label} onChange={(e) => setOption(o.id, { label: e.target.value })}
              placeholder={`Réponse ${i + 1}`} aria-label={`Réponse ${i + 1}`}
              className="h-[50px] flex-1 rounded-lg border border-line bg-white px-5 text-sm focus:border-primary focus:outline-none"
            />
            <button aria-label={`Supprimer la réponse ${i + 1}`} disabled={question.options.length <= 2}
              onClick={() => onChange({ ...question, options: question.options.filter((x) => x.id !== o.id) })}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-danger text-danger disabled:opacity-30">
              <X className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
