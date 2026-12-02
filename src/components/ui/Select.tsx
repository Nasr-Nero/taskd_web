import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: string;
  options: string[];
  tone?: 'light' | 'dark';
};

export function Select({ label, options, tone = 'light', className, id, ...rest }: Props) {
  const selectId = id ?? rest.name;
  return (
    <div className={cn(tone === 'light' && 'w-full')}>
      {label && <label htmlFor={selectId} className="mb-2 block font-display text-base font-bold text-navy">{label}</label>}
      <div className="relative">
        <select
          id={selectId}
          className={cn(
            'h-[50px] w-full appearance-none rounded-lg pl-5 pr-11 text-base focus:outline-none focus:ring-2 focus:ring-primary',
            tone === 'light' ? 'border border-line bg-white text-ink' : 'bg-[#444] font-semibold text-white',
            className,
          )}
          {...rest}
        >
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <ChevronDown aria-hidden className={cn('pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2', tone === 'dark' && 'text-white')} />
      </div>
    </div>
  );
}
