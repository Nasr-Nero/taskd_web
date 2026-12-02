import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

type Props = React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string };

export const Textarea = forwardRef<HTMLTextAreaElement, Props>(function Textarea({ label, error, className, id, ...rest }, ref) {
  const inputId = id ?? rest.name;
  return (
    <div className="w-full">
      {label && <label htmlFor={inputId} className="mb-2 block font-display text-base font-bold text-navy">{label}</label>}
      <textarea
        ref={ref}
        id={inputId}
        className={cn(
          'min-h-[234px] w-full resize-y rounded-lg border border-line bg-white p-5 text-sm leading-6 text-ink focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary',
          error && 'border-danger', className,
        )}
        {...rest}
      />
      {error && <p role="alert" className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
});
