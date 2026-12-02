'use client';

import { cn } from '@/lib/utils';

type Props = { skills: string[]; value?: string; onChange: (s?: string) => void };

export function SkillFilterBar({ skills, value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par compétence">
      {skills.map((s) => {
        const active = s === value;
        return (
          <button
            key={s}
            onClick={() => onChange(active ? undefined : s)}
            aria-pressed={active}
            className={cn('rounded-full px-5 py-2 text-xs transition-colors', active ? 'bg-[#E0E0E0] font-semibold' : 'hover:bg-[#EEE]')}
          >
            {s}
          </button>
        );
      })}
    </div>
  );
}
