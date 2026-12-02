'use client';

import { Timer } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

export function QuizIntroModal({ open, onConfirm, onClose }: { open: boolean; onConfirm: () => void; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} label="Quiz de compétences">
      <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-success/20"><Timer className="h-16 w-16 text-primary" /></div>
      <h2 className="mt-6 text-4xl font-extrabold text-black">Quiz de compétences</h2>
      <p className="mt-4 text-lg text-muted">Vous allez passer un court test pour confirmer vos compétences.</p>
      <Button full className="mt-10" onClick={onConfirm}>Commencer le quiz</Button>
    </Modal>
  );
}
