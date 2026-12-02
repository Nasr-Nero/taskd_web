import type { Metadata } from 'next';
import { EmptyState } from '@/components/ui/EmptyState';
import { ROUTES } from '@/lib/constants';

export const metadata: Metadata = { title: 'Historiques' };

export default function Page() {
  return (
    <>
      <h1 className="page-title mb-10 text-center">Historiques</h1>
      <EmptyState title="Rien à afficher pour l’instant" text="Vos offres et tâches terminées apparaîtront ici." action={{ label: 'Voir mes offres', href: ROUTES.delegueur.offers }} />
    </>
  );
}
