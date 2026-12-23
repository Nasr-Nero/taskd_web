'use client';

import { useState } from 'react';
import { OfferCard } from './OfferCard';
import { OfferSearch } from './OfferSearch';
import { useOffers } from '@/features/offers/hooks';
import { useDebounce } from '@/hooks/useDebounce';
import { getApiErrorMessage } from '@/lib/api-client';

const PAGE = 4;

type Props = { variant: 'owner' | 'browse'; withFilters?: boolean };

export function OfferList({ variant, withFilters }: Props) {
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(PAGE);
  const { data = [], isLoading, error } = useOffers(useDebounce(query));
  const visibleOffers = variant === 'browse' ? data.filter((offer) => offer.status === 'OPEN') : data;

  return (
    <section>
      {variant === 'owner' && (
        <p className="mb-4 text-sm text-muted" role="note">
          L’API actuelle ne permet pas de filtrer les offres par compte.
        </p>
      )}
      <OfferSearch value={query} onChange={setQuery} />
      {withFilters && (
        <p className="mt-8 text-sm text-muted" role="note">
          Le filtre par compétence sera disponible lorsque l’API fournira ces informations.
        </p>
      )}

      <div className="mt-10 space-y-5">
        {isLoading && <p className="text-muted">Chargement des offres…</p>}
        {error && <p role="alert" className="rounded-lg bg-danger/10 p-4 text-danger">{getApiErrorMessage(error)}</p>}
        {!isLoading && !error && visibleOffers.length === 0 && <p className="text-muted">Aucune offre ne correspond à votre recherche.</p>}
        {!error && visibleOffers.slice(0, visible).map((o) => <OfferCard key={o.id} offer={o} variant={variant} />)}
      </div>

      {visible < visibleOffers.length && (
        <button onClick={() => setVisible((v) => v + PAGE)} className="mx-auto mt-6 block font-display text-lg font-bold underline">
          Voir plus…
        </button>
      )}
    </section>
  );
}
