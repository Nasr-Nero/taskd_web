import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="TaskD, accueil" className={cn('font-script text-4xl leading-none', light ? 'text-white' : 'text-primary', className)}>
      TaskD
    </Link>
  );
}
