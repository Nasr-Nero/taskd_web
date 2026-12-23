'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { QuizBuilder } from '@/components/quiz/QuizBuilder';
import { createOffer } from '@/features/offers/api';
import { createQuiz } from '@/features/quiz/api';
import { createTask } from '@/features/tasks/api';
import { getApiErrorMessage } from '@/lib/api-client';
import { ROUTES } from '@/lib/constants';
import { useOfferDraft } from '@/store/offer-draft';
import { useTaskForm } from '@/store/task-form';

export default function TestsPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const offerDraft = useOfferDraft();
  const taskForm = useTaskForm();
  const resetTask = useTaskForm((s) => s.reset);
  const resetOffer = useOfferDraft((s) => s.reset);

  const finish = async () => {
    setError('');
    setPending(true);
    try {
      if (!offerDraft.name.trim() || !offerDraft.city.trim()) {
        throw new Error('Le nom et la ville de l’offre sont requis pour créer l’offre.');
      }
      const offer = await createOffer({
        title: offerDraft.name.trim(),
        city: offerDraft.city.trim(),
        budget: offerDraft.max,
      });
      const task = await createTask(offer.id, {
        title: taskForm.title,
        description: taskForm.description,
        deadline: taskForm.deadline,
        skills: taskForm.skills,
        level: taskForm.level,
        currency: taskForm.currency,
        budgetMin: taskForm.min,
        budgetMax: taskForm.max,
        attachmentIds: taskForm.attachments.map((a) => a.id),
      });
      if (taskForm.questions.length > 0) {
        await createQuiz(task.id, {
          title: `${taskForm.title} - Quiz`,
          questions: taskForm.questions.map((q) => ({
            id: q.id,
            prompt: q.prompt,
            options: q.options.map((o) => ({ id: o.id, label: o.label, correct: Boolean(o.correct) })),
          })),
        });
      }
      resetTask();
      resetOffer();
      router.push(ROUTES.delegueur.offer(offer.id));
    } catch (submitError) {
      setError(submitError instanceof Error && !('status' in submitError)
        ? submitError.message
        : getApiErrorMessage(submitError));
    } finally {
      setPending(false);
    }
  };

  return (
    <>
      <QuizBuilder onFinish={() => { void finish(); }} />
      {pending && <p role="status" className="mt-6 text-muted">Création de l’offre, de la tâche et du quiz…</p>}
      {error && <p role="alert" className="mt-6 rounded-lg bg-danger/10 p-4 text-danger">{error}</p>}
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="font-medium text-primary underline" onClick={() => router.push(ROUTES.newTask.info)}>Modifier la tâche</button>
        <button className="font-medium text-primary underline" onClick={() => { resetTask(); resetOffer(); router.push(ROUTES.delegueur.offers); }}>
          Quitter le brouillon
        </button>
      </div>
    </>
  );
}
