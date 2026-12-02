import type { Metadata } from 'next';
import { OfferList } from '@/components/offers/OfferList';

export const metadata: Metadata = { title: 'Offres' };

export default function CollaboratorOffersPage() {
  return (
    <div className="mx-auto max-w-[1140px]">
      <h1 className="page-title max-w-[700px]">Faites-vous remarquer dès le premier instant et prenez le devant</h1>
      <div className="mt-16"><OfferList variant="browse" withFilters /></div>
    </div>
  );
}
