'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Bell, LogOut, MessageSquareText } from 'lucide-react';
import { Logo } from './Logo';
import { ConfirmModal } from '@/components/modals/ConfirmModal';
import { useAuth } from '@/features/auth/hooks';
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
  const { logout, pending } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Ferme le menu si on clique ailleurs ou si on appuie sur Échap
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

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

          <div ref={menuRef} className="relative">
            <button
              aria-label="Mon compte"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="h-9 w-9 rounded-full bg-[#C4C4C4]"
            />
            {menuOpen && (
              <div role="menu" className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl bg-white p-2 shadow-lg ring-1 ring-black/5">
                <button
                  role="menuitem"
                  onClick={() => { setMenuOpen(false); setConfirmOpen(true); }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-danger hover:bg-surface"
                >
                  <LogOut className="h-4 w-4" /> Se déconnecter
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmModal
        open={confirmOpen}
        title="Se déconnecter ?"
        message="Vous allez quitter votre espace. Vous pourrez vous reconnecter à tout moment."
        confirmLabel="Oui, me déconnecter"
        cancelLabel="Rester connecté"
        loading={pending}
        onConfirm={logout}
        onCancel={() => setConfirmOpen(false)}
      />
    </header>
  );
}