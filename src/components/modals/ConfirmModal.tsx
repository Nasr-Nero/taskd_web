'use client';

import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

type Props = {
    open: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    loading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
};

export function ConfirmModal({
    open, title, message, confirmLabel = 'Confirmer', cancelLabel = 'Annuler', loading, onConfirm, onCancel,
}: Props) {
    return (
    <Modal open={open} onClose={onCancel} label={title} className="max-w-[460px]">
        <h2 className="text-2xl font-extrabold text-black">{title}</h2>
        <p className="mt-3 text-base leading-6 text-muted">{message}</p>
        <div className="mt-8 space-y-3">
        <Button full onClick={onConfirm} disabled={loading}>{loading ? 'Veuillez patienter…' : confirmLabel}</Button>
        <Button full variant="outline" onClick={onCancel} disabled={loading}>{cancelLabel}</Button>
        </div>
    </Modal>
        );
}