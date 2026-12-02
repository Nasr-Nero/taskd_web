'use client';

import { Search } from 'lucide-react';
import { useState } from 'react';

type Props = { value?: string; onChange?: (v: string) => void; placeholder?: string };

/** Contrôlé si `value` est fourni, sinon autonome (utilisable depuis un composant serveur). */
export function OfferSearch({ value, onChange, placeholder = 'Rechercher votre offre' }: Props) {
  const [inner, setInner] = useState('');
  const current = value ?? inner;
  return (
    <div className="relative w-full max-w-[453px]">
      <Search aria-hidden className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink" />
      <input
        type="search"
        value={current}
        onChange={(e) => { setInner(e.target.value); onChange?.(e.target.value); }}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-[50px] w-full rounded-lg border border-line bg-white pl-12 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
      />
    </div>
  );
}
