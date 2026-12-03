import type { ComponentPropsWithRef, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

const control =
  'box-border w-full rounded-[10px] border bg-paper px-3.5 text-base text-ink placeholder:text-muted aria-[invalid=true]:border-error aria-[invalid=true]:border-2';

type FieldProps = {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  optionalLabel?: string;
  children: (a11y: {
    id: string;
    'aria-describedby'?: string;
    'aria-invalid'?: true;
    'aria-errormessage'?: string;
  }) => ReactNode;
  className?: string;
};

/** Visible label, optional hint, and an error in words with an icon (never colour alone). */
export function Field({ id, label, hint, error, optionalLabel, children, className }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-error` : undefined;
  const describedBy = [errId, hintId].filter(Boolean).join(' ') || undefined;
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
        {optionalLabel ? <span className="font-normal text-muted"> {optionalLabel}</span> : null}
      </label>
      {children({
        id,
        'aria-describedby': describedBy,
        ...(error ? { 'aria-invalid': true, 'aria-errormessage': errId } : {}),
      })}
      {error ? (
        <span id={errId} className="flex items-start gap-1.5 text-sm font-medium text-error">
          <Icon name="alert" size={16} strokeWidth={2.2} className="mt-0.5 flex-none" />
          {error}
        </span>
      ) : null}
      {hint ? (
        <span id={hintId} className="text-[13px] text-muted">
          {hint}
        </span>
      ) : null}
    </div>
  );
}

export function Input({ className, ...rest }: ComponentPropsWithRef<'input'>) {
  return <input className={cn(control, 'h-12 border-line-3', className)} {...rest} />;
}

export function Textarea({ className, rows = 5, ...rest }: ComponentPropsWithRef<'textarea'>) {
  return (
    <textarea
      rows={rows}
      className={cn(control, 'min-h-32 resize-y border-line-3 py-3', className)}
      {...rest}
    />
  );
}

export function Select({ className, children, ...rest }: ComponentPropsWithRef<'select'>) {
  return (
    <select className={cn(control, 'h-12 appearance-auto border-line-3', className)} {...rest}>
      {children}
    </select>
  );
}
