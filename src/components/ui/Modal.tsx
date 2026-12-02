'use client';

import { useEffect } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  open: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  className?: string;
  label: string;
};

export function Modal({ open, onClose, children, className, label }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        className={cn('w-full max-w-[560px] rounded-2xl bg-white px-10 py-12 text-center shadow-xl', className)}
      >
        {children}
      </div>
    </div>
  );
}
