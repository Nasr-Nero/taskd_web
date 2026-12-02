'use client';

import { useState } from 'react';
import { SelectedByModal } from '@/components/modals/SelectedByModal';
import { EmptyState } from '@/components/ui/EmptyState';
import { ROUTES } from '@/lib/constants';

export default function TaskTrackingPage() {
  // Mock : à remplacer par une notification reçue de l'API (candidature acceptée)
  const [pending, setPending] = useState(true);
  return (
    <>
      <h1 className="page-title mb-10 text-center">Suivi de tâches</h1>
      <EmptyState title="Aucune tâche en cours" text="Vos tâches acceptées apparaîtront ici." action={{ label: 'Voir les offres', href: ROUTES.collaborateur.offers }} />
      <SelectedByModal open={pending} delegator="KAKPA Karis" offerTitle="Conception de site web"
        onAccept={() => setPending(false)} onCancel={() => setPending(false)} />
    </>
  );
}
