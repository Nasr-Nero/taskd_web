'use client';

import { Award } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

type Props = { open: boolean; delegator: string; offerTitle: string; onAccept: () => void; onCancel: () => void };

export function SelectedByModal({ open, delegator, offerTitle, onAccept, onCancel }: Props) {
  return (
    <Modal open={open} onClose={onCancel} label="Vous avez été sélectionné">
      <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-surface"><Award className="h-14 w-14 text-gold" /></div>
      <h2 className="mt-6 text-3xl font-extrabold text-black">Félicitations</h2>
      <p className="mt-3 text-base text-muted">
        Vous venez d’être sélectionné par <strong className="text-black">{delegator}</strong> pour l’offre{' '}
        <strong className="text-primary">{offerTitle}</strong>
      </p>
      <div className="mt-8 space-y-3">
        <Button full onClick={onAccept}>Accepter</Button>
        <Button full variant="outline" onClick={onCancel}>Annuler</Button>
      </div>
    </Modal>
  );
}
