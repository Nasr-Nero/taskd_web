import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

type Props = React.InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string; trailing?: React.ReactNode };

export const Input = forwardRef<HTMLInputElement, Props>(function Input({ label, error, trailing, className, id, ...rest }, ref) {
  const inputId = id ?? rest.name;
  return (
    <div className="w-full">
      {label && <label htmlFor={inputId} className="mb-2 block font-display text-base font-bold text-navy">{label}</label>}
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          className={cn(
            'h-[50px] w-full rounded-lg border border-line bg-white px-5 text-sm text-ink placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary',
            error && 'border-danger focus:border-danger focus:ring-danger',
            trailing && 'pr-12', className,
          )}
          {...rest}
        />
        {trailing && <span className="absolute inset-y-0 right-4 flex items-center text-ink">{trailing}</span>}
      </div>
      {error && <p role="alert" className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
});
