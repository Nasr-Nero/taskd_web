import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = {
  children: React.ReactNode;
  variant?: 'grey' | 'outline' | 'selected';
  onRemove?: () => void;
  onClick?: () => void;
  className?: string;
};

export function Tag({ children, variant = 'grey', onRemove, onClick, className }: Props) {
  const styles = {
    grey: 'bg-[#F0F0F0] text-ink',
    outline: 'border border-primary bg-white text-primary',
    selected: 'bg-[#F0F0F0] text-muted',
  }[variant];
  const base = cn('inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs', styles, className);

  if (onClick) {
    return <button type="button" onClick={onClick} className={cn(base, 'hover:bg-[#E4E4E4]')}>{children}</button>;
  }
  return (
    <span className={base}>
      {children}
      {onRemove && (
        <button type="button" onClick={onRemove} aria-label={`Retirer ${String(children)}`}>
          <X className="h-3 w-3" />
        </button>
      )}
    </span>
  );
}
