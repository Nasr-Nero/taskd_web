import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type Props = { value: number; size?: number; className?: string };

export function Rating({ value, size = 14, className }: Props) {
  return (
    <span className={cn('inline-flex gap-0.5', className)} role="img" aria-label={`${value} étoiles sur 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={i < Math.round(value) ? 'fill-gold text-gold' : 'text-line'}
        />
      ))}
    </span>
  );
}
