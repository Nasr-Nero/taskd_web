'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './Logo';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/lib/constants';
import { cn } from '@/lib/utils';

const links = [
  { href: ROUTES.searchTask, label: 'Chercher une tâche' },
  { href: ROUTES.delegate, label: 'Déléguer une tâche' },
  { href: ROUTES.why, label: 'Pourquoi TaskD' },
];

export function PublicHeader() {
  const pathname = usePathname();
  return (
    <header className="bg-surface">
      <div className="page-container flex h-[117px] items-center justify-between">
        <nav className="flex items-center gap-9" aria-label="Navigation principale">
          <Logo />
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn('hidden text-base md:inline', pathname.startsWith(l.href) ? 'text-primary' : 'text-navy hover:text-primary')}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Button href={ROUTES.signup} variant="outline-dark" size="sm">S’inscrire</Button>
          <Button href={ROUTES.login} size="sm">Se connecter</Button>
        </div>
      </div>
    </header>
  );
}
