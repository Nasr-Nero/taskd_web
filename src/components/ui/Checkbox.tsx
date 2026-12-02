import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = { checked: boolean; onChange: (v: boolean) => void; label: string; className?: string };

/** Case carrée bleue façon maquette (réponse correcte / réponse choisie). */
export function Checkbox({ checked, onChange, label, className }: Props) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors',
        checked ? 'bg-primary text-white' : 'bg-[#EFEFEF] text-white hover:bg-[#E0E0E0]',
        className,
      )}
    >
      <Check className="h-4 w-4" strokeWidth={3} />
    </button>
  );
}
