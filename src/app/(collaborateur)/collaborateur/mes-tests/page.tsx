import type { Metadata } from 'next';
import { EmptyState } from '@/components/ui/EmptyState';
import { ROUTES } from '@/lib/constants';

export const metadata: Metadata = { title: 'Mes tests' };

export default function MyTestsPage() {
  return (
    <>
      <h1 className="page-title mb-10 text-center">Mes tests</h1>
      <EmptyState title="Aucun test passé" text="Postulez à une offre pour passer votre premier test de compétences." action={{ label: 'Voir les offres', href: ROUTES.collaborateur.offers }} />
    </>
  );
}
