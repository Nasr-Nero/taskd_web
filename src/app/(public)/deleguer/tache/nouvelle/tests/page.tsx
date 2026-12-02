'use client';

import { useRouter } from 'next/navigation';
import { TaskCreatedModal } from '@/components/modals/TaskCreatedModal';
import { QuizBuilder } from '@/components/quiz/QuizBuilder';
import { useModal } from '@/hooks/useModal';
import { ROUTES } from '@/lib/constants';
import { useOfferDraft } from '@/store/offer-draft';
import { useTaskForm } from '@/store/task-form';

export default function TestsPage() {
  const router = useRouter();
  const created = useModal();
  const resetTask = useTaskForm((s) => s.reset);
  const resetOffer = useOfferDraft((s) => s.reset);

  // TODO: appeler useCreateTask().mutate(...) avant d'ouvrir la modale
  return (
    <>
      <QuizBuilder onFinish={created.show} />
      <TaskCreatedModal
        open={created.open}
        onAddTask={() => { resetTask(); created.hide(); router.push(ROUTES.newTask.info); }}
        onAddOffer={() => { resetTask(); resetOffer(); created.hide(); router.push(ROUTES.newOffer); }}
        onLater={() => { resetTask(); resetOffer(); router.push(ROUTES.delegueur.offers); }}
      />
    </>
  );
}
