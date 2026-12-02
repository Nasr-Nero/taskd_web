import type { Metadata } from 'next';
import { EmptyState } from '@/components/ui/EmptyState';
import { ROUTES } from '@/lib/constants';

export const metadata: Metadata = { title: 'Historiques' };

export default function HistoryPage() {
  return (
    <>
      <h1 className="page-title mb-10 text-center">Historiques</h1>
      <EmptyState title="Rien à afficher pour l’instant" text="Vos candidatures et tâches terminées apparaîtront ici." action={{ label: 'Voir les offres', href: ROUTES.collaborateur.offers }} />
    </>
  );
}
