'use client';

import { cn } from '@/lib/utils';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

type Props = { items: TabItem[]; value: string; onChange: (id: string) => void; className?: string };

export function Tabs({ items, value, onChange, className }: Props) {
  return (
    <div role="tablist" className={cn('flex flex-wrap justify-center gap-8', className)}>
      {items.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t.id)}
            className={cn(
              'flex items-center gap-2 border-b-4 px-2 pb-2 font-display text-lg font-semibold transition-colors',
              active ? 'border-primary text-primary' : 'border-transparent text-line hover:text-muted',
            )}
          >
            {t.icon}
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
