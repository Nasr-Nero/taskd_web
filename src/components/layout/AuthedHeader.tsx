'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, MessageSquareText } from 'lucide-react';
import { Logo } from './Logo';
import { ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import type { Role } from '@/types';

const menus: Record<Role, { href: string; label: string }[]> = {
  delegueur: [
    { href: ROUTES.delegueur.offers, label: 'Mes offres' },
    { href: ROUTES.delegueur.findApplicant, label: 'Trouver un postulant' },
    { href: ROUTES.delegueur.tracking, label: 'Suivi de tâches' },
    { href: ROUTES.delegueur.history, label: 'Historiques' },
  ],
  collaborateur: [
    { href: ROUTES.collaborateur.offers, label: 'Mes offres' },
    { href: ROUTES.collaborateur.tests, label: 'Mes tests' },
    { href: ROUTES.collaborateur.tracking, label: 'Suivi de tâches' },
    { href: ROUTES.collaborateur.history, label: 'Historiques' },
  ],
};

export function AuthedHeader({ role }: { role: Role }) {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 h-[73px] bg-white">
      <div className="mx-auto flex h-full max-w-[1290px] items-center justify-between px-6">
        <nav className="flex items-center gap-9" aria-label="Navigation principale">
          <Logo />
          {menus[role].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn('hidden text-sm md:inline', pathname.startsWith(l.href) ? 'text-primary' : 'text-navy hover:text-primary')}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <button aria-label="Messages"><MessageSquareText className="h-6 w-6" /></button>
          <button aria-label="Notifications"><Bell className="h-6 w-6" /></button>
          <button aria-label="Mon compte" className="h-9 w-9 rounded-full bg-[#C4C4C4]" />
        </div>
      </div>
    </header>
  );
}
