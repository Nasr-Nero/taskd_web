import { Check } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface Step { id: string; label: string; href: string }

/** Étapes : validée (✓ vert), en cours (carré vert), à venir (grisé). */
export function Stepper({ steps, currentId }: { steps: Step[]; currentId: string }) {
  const currentIndex = steps.findIndex((s) => s.id === currentId);
  return (
    <ol className="flex flex-wrap gap-x-10 gap-y-3" aria-label="Progression">
      {steps.map((s, i) => {
        const done = i < currentIndex;
        const current = i === currentIndex;
        return (
          <li key={s.id} aria-current={current ? 'step' : undefined}>
            <Link
              href={done ? s.href : '#'}
              aria-disabled={!done && !current}
              className={cn(
                'flex items-center gap-2 border-b-4 px-1 pb-1 font-display text-lg font-semibold',
                done ? 'border-success/50 text-success' : current ? 'border-success/30 text-success/60' : 'border-success/10 text-success/20',
                !done && 'pointer-events-none',
              )}
            >
              <span className={cn('flex h-5 w-5 items-center justify-center rounded', done ? 'bg-success' : current ? 'bg-success/40' : 'bg-success/20')}>
                {done && <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />}
              </span>
              {s.label}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
