import type { Metadata } from 'next';
import { EmptyState } from '@/components/ui/EmptyState';
import { ROUTES } from '@/lib/constants';

export const metadata: Metadata = { title: 'Suivi de tâches' };

export default function Page() {
  return (
    <>
      <h1 className="page-title mb-10 text-center">Suivi de tâches</h1>
      <EmptyState title="Rien à afficher pour l’instant" text="Les tâches en cours apparaîtront ici dès que vous aurez accepté un collaborateur." action={{ label: 'Voir mes offres', href: ROUTES.delegueur.offers }} />
    </>
  );
}
