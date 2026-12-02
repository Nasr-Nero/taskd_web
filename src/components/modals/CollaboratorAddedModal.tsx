'use client';

import { Check } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

export function CollaboratorAddedModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose} label="Collaborateur ajouté">
      <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-surface"><Check className="h-16 w-16 text-success" strokeWidth={4} /></div>
      <h2 className="mt-6 text-4xl font-extrabold text-black">Félicitations</h2>
      <p className="mt-4 text-lg text-muted">Vous venez d’ajouter un collaborateur à votre niche de travail.</p>
      <Button full className="mt-10" onClick={onClose}>OK</Button>
    </Modal>
  );
}
