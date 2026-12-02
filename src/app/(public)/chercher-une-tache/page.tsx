import type { Metadata } from 'next';
import { OfferList } from '@/components/offers/OfferList';

export const metadata: Metadata = { title: 'Chercher une tâche' };

export default function SearchTaskPage() {
  return (
    <div className="page-container pt-8">
      <h1 className="page-title max-w-[700px]">Faites-vous remarquer dès le premier instant et prenez le devant</h1>
      <div className="mt-12"><OfferList variant="browse" withFilters /></div>
    </div>
  );
}
