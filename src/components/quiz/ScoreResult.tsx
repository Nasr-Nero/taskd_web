'use client';

import { Trophy } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ConfirmModal } from '@/components/modals/ConfirmModal';
import { Button } from '@/components/ui/Button';
import { PASS_SCORE, ROUTES } from '@/lib/constants';

export function ScoreResult({ score }: { score: number }) {
  const router = useRouter();
  const [confirmHome, setConfirmHome] = useState(false);

  return (
    <div className="mx-auto flex max-w-[715px] flex-col items-center text-center">
      <Trophy aria-hidden className="h-[330px] w-[330px] text-gold" strokeWidth={1} />
      <h1 className="font-display text-4xl font-extrabold text-black">Votre score :</h1>
      <p className="mt-2 font-display text-5xl font-bold text-primary">{score}<span className="text-2xl text-black">/100</span></p>
      <p className="mt-6 text-xl leading-8 text-muted">
        Le score est exprimé en pourcentage.{' '}
        {score >= PASS_SCORE
          ? 'Au-delà de 50 %, vous avez de fortes chances d’être retenu.'
          : 'En dessous de 50 %, vos chances d’être retenu sont plus faibles.'}{' '}
        Le délégueur vous répondra dans tous les cas.
      </p>
      <div className="mt-12 flex w-full gap-5">
        <Button variant="outline" full onClick={() => setConfirmHome(true)}>Retour à l’accueil</Button>
        <Button href={ROUTES.collaborateur.offers} full>Retour aux offres</Button>
      </div>

      <ConfirmModal
        open={confirmHome}
        title="Retourner à l’accueil ?"
        message="Vous allez quitter l’écran de résultat. Votre score est enregistré."
        confirmLabel="Oui, retourner à l’accueil"
        cancelLabel="Rester ici"
        onConfirm={() => router.push(ROUTES.home)}
        onCancel={() => setConfirmHome(false)}
      />
    </div>
  );
}