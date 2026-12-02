import type { Metadata } from 'next';
import { OfferList } from '@/components/offers/OfferList';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/lib/constants';

export const metadata: Metadata = { title: 'Mes offres' };

export default function MyOffersPage() {
  return (
    <div className="mx-auto max-w-[1140px]">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <h1 className="page-title max-w-[600px]">Ajoutez encore plus d’offres et optimisez vos projets</h1>
        <Button href={ROUTES.newOffer} size="sm" className="w-[221px]">Poster une offre</Button>
      </div>
      <div className="mt-16"><OfferList variant="owner" /></div>
    </div>
  );
}
