'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      icon,
      iconPosition = 'left',
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center gap-2 font-medium
      rounded-md transition-all duration-[120ms] ease-[cubic-bezier(0.4,0,0.2,1)]
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]
      focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]
      disabled:opacity-50 disabled:cursor-not-allowed
      active:scale-[0.98]
    `;

    const variantStyles = {
      primary: `
        bg-[var(--color-primary)] text-[var(--color-bg)]
        hover:bg-[var(--color-primary-hover)]
        active:bg-[var(--color-primary-hover)]
        shadow-sm
      `,
      secondary: `
        bg-[var(--color-secondary-bg)] text-[var(--color-text-primary)]
        hover:bg-[var(--color-secondary)]
        hover:text-[var(--color-bg)]
        active:bg-[var(--color-secondary-hover)]
        active:text-[var(--color-bg)]
        border border-transparent
      `,
      outline: `
        bg-transparent text-[var(--color-text-primary)]
        border border-[var(--color-border-default)]
        hover:bg-[var(--color-paper-dark)]
        active:bg-[var(--color-paper-dark)]
      `,
      ghost: `
        bg-transparent text-[var(--color-text-primary)]
        hover:bg-[var(--color-paper-dark)]
        active:bg-[var(--color-paper-dark)]
      `,
      destructive: `
        bg-[var(--color-error)] text-[var(--color-bg)]
        hover:bg-[var(--color-error-hover)]
        active:bg-[var(--color-error-hover)]
        shadow-sm
      `,
    };

    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm gap-1.5',
      md: 'px-4 py-2 text-base gap-2',
      lg: 'px-6 py-3 text-lg gap-2.5',
    };

    const widthStyles = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], widthStyles, className)}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading ? (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : icon && iconPosition === 'left' ? (
          <span aria-hidden="true">{icon}</span>
        ) : null}
        {children}
        {icon && iconPosition === 'right' && !loading && (
          <span aria-hidden="true">{icon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';