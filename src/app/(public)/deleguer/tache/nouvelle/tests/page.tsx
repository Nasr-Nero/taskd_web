'use client';

import { useRouter } from 'next/navigation';
import { QuizBuilder } from '@/components/quiz/QuizBuilder';
import { ROUTES } from '@/lib/constants';
import { useOfferDraft } from '@/store/offer-draft';
import { useTaskForm } from '@/store/task-form';
import { useState } from 'react';

export default function TestsPage() {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const resetTask = useTaskForm((s) => s.reset);
  const resetOffer = useOfferDraft((s) => s.reset);

  return (
    <>
      <QuizBuilder onFinish={() => setMessage('La création des offres et des tâches n’est pas encore prise en charge par l’API. Vos données sont conservées dans le brouillon.')} />
      {message && <p role="alert" className="mt-6 rounded-lg bg-danger/10 p-4 text-danger">{message}</p>}
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="font-medium text-primary underline" onClick={() => router.push(ROUTES.newTask.info)}>Modifier la tâche</button>
        <button className="font-medium text-primary underline" onClick={() => { resetTask(); resetOffer(); router.push(ROUTES.delegueur.offers); }}>
          Quitter le brouillon
        </button>
      </div>
    </>
  );
}
