'use client';

import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export function BackLink({ className }: { className?: string }) {
  const router = useRouter();
  return (
    <button onClick={() => router.back()} className={cn('flex items-center gap-3 font-display text-base font-bold text-ink hover:text-primary', className)}>
      <ArrowLeft className="h-5 w-5" /> Retour
    </button>
  );
}
