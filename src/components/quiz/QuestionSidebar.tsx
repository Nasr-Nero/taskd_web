import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { QuizQuestion } from '@/types';

type Props = { questions: QuizQuestion[]; activeId: string; onSelect: (id: string) => void; onRemove: (id: string) => void };

export function QuestionSidebar({ questions, activeId, onSelect, onRemove }: Props) {
  return (
    <nav aria-label="Questions" className="min-h-[490px] w-[207px] shrink-0 rounded-lg bg-surface py-4">
      <ul className="space-y-1">
        {questions.map((q, i) => {
          const active = q.id === activeId;
          return (
            <li key={q.id} className={cn('flex items-center justify-between border-l-4 px-4 py-3', active ? 'border-primary bg-primary-soft text-primary' : 'border-transparent')}>
              <button onClick={() => onSelect(q.id)} className="flex-1 text-left font-display text-lg font-semibold">Question {i + 1}</button>
              {active && questions.length > 1 && (
                <button onClick={() => onRemove(q.id)} aria-label={`Supprimer la question ${i + 1}`}><X className="h-4 w-4" /></button>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
