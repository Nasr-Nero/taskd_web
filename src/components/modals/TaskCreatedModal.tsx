'use client';

import { Award } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

type Props = { open: boolean; onAddTask: () => void; onAddOffer: () => void; onLater: () => void };

export function TaskCreatedModal({ open, onAddTask, onAddOffer, onLater }: Props) {
  return (
    <Modal open={open} onClose={onLater} label="Tâche créée">
      <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-surface"><Award className="h-16 w-16 text-gold" /></div>
      <h2 className="mt-6 text-4xl font-extrabold text-black">Félicitations</h2>
      <p className="mx-auto mt-4 max-w-sm text-lg text-muted">Vous venez de créer une tâche. Continuez à optimiser votre travail en créant encore plus de tâches.</p>
      <div className="mt-8 space-y-3">
        <Button full onClick={onAddTask}>Ajouter une tâche</Button>
        <Button full variant="secondary" onClick={onAddOffer}>Ajouter une offre</Button>
        <Button full variant="outline" onClick={onLater}>Plus tard</Button>
      </div>
    </Modal>
  );
}
