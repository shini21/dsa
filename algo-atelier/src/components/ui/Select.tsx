'use client';

import { forwardRef, SelectHTMLAttributes, useId } from 'react';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, helperText, error, options, placeholder, id, disabled, required, ...props }, ref) => {
    const generatedId = useId();
    const selectId = id || generatedId;
    const helperId = helperText ? `${selectId}-helper` : undefined;
    const errorId = error ? `${selectId}-error` : undefined;

    const baseStyles = `
      w-full rounded-md border bg-[var(--color-bg-elevated)]
      text-[var(--color-text-primary)]
      transition-all duration-[120ms] ease-[cubic-bezier(0.4,0,0.2,1)]
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]
      focus-visible:ring-offset-0
      disabled:opacity-50 disabled:cursor-not-allowed
      appearance-none
      cursor-pointer
    `;

    const stateStyles = error
      ? 'border-[var(--color-error)] focus-visible:ring-[var(--color-error)]'
      : 'border-[var(--color-border-default)] hover:border-[var(--color-muted-light)] focus:border-[var(--color-primary)]';

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={selectId}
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
          <select
            ref={ref}
            id={selectId}
            className={cn(baseStyles, stateStyles, 'px-4 py-2.5 pr-10', className)}
            disabled={disabled}
            required={required}
            aria-describedby={cn(helperId, errorId)}
            aria-invalid={!!error}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
          <div
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] pointer-events-none"
            aria-hidden="true"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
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

Select.displayName = 'Select';