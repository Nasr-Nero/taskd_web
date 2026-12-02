'use client';

import { useState } from 'react';
import { OfferCard } from './OfferCard';
import { OfferSearch } from './OfferSearch';
import { SkillFilterBar } from './SkillFilterBar';
import { useOffers } from '@/features/offers/hooks';
import { useDebounce } from '@/hooks/useDebounce';

const FILTER_SKILLS = ['Web Design', 'Java', 'Marketing', 'DevOps', 'Developpement mobile', 'Intelligence artificielle', 'Datascience'];
const PAGE = 4;

type Props = { variant: 'owner' | 'browse'; withFilters?: boolean };

export function OfferList({ variant, withFilters }: Props) {
  const [query, setQuery] = useState('');
  const [skill, setSkill] = useState<string>();
  const [visible, setVisible] = useState(PAGE);
  const { data = [], isLoading } = useOffers(useDebounce(query), skill);

  return (
    <section>
      <OfferSearch value={query} onChange={setQuery} />
      {withFilters && <div className="mt-8"><SkillFilterBar skills={FILTER_SKILLS} value={skill} onChange={setSkill} /></div>}

      <div className="mt-10 space-y-5">
        {isLoading && <p className="text-muted">Chargement des offres…</p>}
        {!isLoading && data.length === 0 && <p className="text-muted">Aucune offre ne correspond à votre recherche.</p>}
        {data.slice(0, visible).map((o) => <OfferCard key={o.id} offer={o} variant={variant} />)}
      </div>

      {visible < data.length && (
        <button onClick={() => setVisible((v) => v + PAGE)} className="mx-auto mt-6 block font-display text-lg font-bold underline">
          Voir plus…
        </button>
      )}
    </section>
  );
}
