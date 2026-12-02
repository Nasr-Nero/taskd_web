import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'outline' | 'outline-dark';
type Size = 'md' | 'sm';

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-white hover:bg-[#007bc2]',
  secondary: 'bg-primary-dark text-white hover:bg-[#184c69]',
  outline: 'border border-primary bg-white text-primary hover:bg-primary-soft',
  'outline-dark': 'border border-ink bg-white text-ink hover:bg-surface',
};
const sizes: Record<Size, string> = {
  md: 'h-[50px] px-6 text-base',
  sm: 'h-10 px-4 text-sm',
};

type Props = {
  variant?: Variant;
  size?: Size;
  full?: boolean;
  href?: string;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ variant = 'primary', size = 'md', full, href, className, children, ...rest }: Props) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant], sizes[size], full && 'w-full', className,
  );
  if (href) {
    return <Link href={href} className={classes}>{children}</Link>;
  }
  return <button className={classes} {...rest}>{children}</button>;
}
