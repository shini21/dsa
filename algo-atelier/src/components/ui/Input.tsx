'use client';

import { forwardRef, InputHTMLAttributes, LabelHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, error, leadingIcon, trailingIcon, id, disabled, required, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).slice(2, 9)}`;
    const helperId = helperText ? `${inputId}-helper` : undefined;
    const errorId = error ? `${inputId}-error` : undefined;

    const baseInputStyles = `
      w-full rounded-md border bg-[var(--color-bg-elevated)]
      text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)]
      transition-all duration-[120ms] ease-[cubic-bezier(0.4,0,0.2,1)]
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]
      focus-visible:ring-offset-0
      disabled:opacity-50 disabled:cursor-not-allowed
    `;

    const stateStyles = error
      ? 'border-[var(--color-error)] focus-visible:ring-[var(--color-error)]'
      : 'border-[var(--color-border-default)] hover:border-[var(--color-muted-light)] focus:border-[var(--color-primary)]';

    const paddingStyles = leadingIcon ? 'pl-10' : 'pl-4';
    const trailingPaddingStyles = trailingIcon ? 'pr-10' : 'pr-4';

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className={cn(
              'block text-sm font-medium text-[var(--color-text-primary)] mb-1.5',
              disabled && 'opacity-50'
            )}
          >
            {label}
            {required && <span className="text-[var(--color-error)] ml-1" aria-hidden="true">*</span>}
          </label>
        )}
        <div className="relative">
          {leadingIcon && (
            <div
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none"
              aria-hidden="true"
            >
              {leadingIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(baseInputStyles, stateStyles, paddingStyles, trailingPaddingStyles, 'py-2.5', className)}
            disabled={disabled}
            required={required}
            aria-describedby={cn(helperId, errorId)}
            aria-invalid={!!error}
            {...props}
          />
          {trailingIcon && (
            <div
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none"
              aria-hidden="true"
            >
              {trailingIcon}
            </div>
          )}
        </div>
        {error && (
          <p id={errorId} className="mt-1.5 text-sm text-[var(--color-error)]" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={helperId} className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';