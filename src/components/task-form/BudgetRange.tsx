'use client';

import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { CURRENCIES } from '@/lib/constants';
import type { Currency } from '@/types';

type Props = {
  currency: Currency; min: number; max: number;
  onChange: (v: { currency: Currency; min: number; max: number }) => void;
  label?: string; stacked?: boolean; error?: string;
};

export function BudgetRange({ currency, min, max, onChange, label = 'Budget alloué', stacked, error }: Props) {
  return (
    <fieldset>
      <legend className="mb-2 font-display text-base font-bold text-navy">{label}</legend>
      <div className={stacked ? 'flex items-start gap-1' : 'flex items-center gap-3'}>
        <div className="w-[97px] shrink-0">
          <Select tone="dark" aria-label="Devise" options={CURRENCIES} value={currency}
            onChange={(e) => onChange({ currency: e.target.value as Currency, min, max })} />
        </div>
        <div className={stacked ? 'flex-1 space-y-3' : 'flex flex-1 items-center gap-3'}>
          <Input type="number" aria-label="Budget minimum" value={min} min={0}
            onChange={(e) => onChange({ currency, min: Number(e.target.value), max })} />
          {!stacked && <span className="font-display font-bold">à</span>}
          <Input type="number" aria-label="Budget maximum" value={max} min={0} error={error}
            onChange={(e) => onChange({ currency, min, max: Number(e.target.value) })} />
        </div>
      </div>
    </fieldset>
  );
}
