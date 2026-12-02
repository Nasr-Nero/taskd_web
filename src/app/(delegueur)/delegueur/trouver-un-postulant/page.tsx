import type { Metadata } from 'next';
import { EmptyState } from '@/components/ui/EmptyState';
import { ROUTES } from '@/lib/constants';

export const metadata: Metadata = { title: 'Trouver un postulant' };

export default function Page() {
  return (
    <>
      <h1 className="page-title mb-10 text-center">Trouver un postulant</h1>
      <EmptyState title="Rien à afficher pour l’instant" text="Recherchez des profils qualifiés et invitez-les à postuler. Cette page sera disponible prochainement." action={{ label: 'Voir mes offres', href: ROUTES.delegueur.offers }} />
    </>
  );
}
