'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { QuizIntroModal } from '@/components/modals/QuizIntroModal';
import { useModal } from '@/hooks/useModal';
import { ROUTES } from '@/lib/constants';

/** Postuler : ouvre l'introduction du quiz puis lance le test. */
export function ApplyButton({ offerId, className }: { offerId: string; className?: string }) {
  const router = useRouter();
  const intro = useModal();
  return (
    <>
      <Button className={className} onClick={intro.show}>Postuler</Button>
      <QuizIntroModal
        open={intro.open}
        onClose={intro.hide}
        onConfirm={() => { intro.hide(); router.push(ROUTES.collaborateur.quiz(offerId)); }}
      />
    </>
  );
}
