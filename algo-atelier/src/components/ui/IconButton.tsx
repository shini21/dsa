'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'subtle';
  'aria-label': string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, size = 'md', variant = 'default', 'aria-label': ariaLabel, children, disabled, ...props }, ref) => {
    const baseStyles = `
      inline-flex items-center justify-center rounded-md
      transition-all duration-[120ms] ease-[cubic-bezier(0.4,0,0.2,1)]
      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]
      focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]
      disabled:opacity-50 disabled:cursor-not-allowed
      active:scale-[0.95]
    `;

    const sizeStyles = {
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-12 h-12',
    };

    const variantStyles = {
      default: `
        text-[var(--color-text-secondary)]
        hover:text-[var(--color-text-primary)]
        hover:bg-[var(--color-paper-dark)]
      `,
      subtle: `
        text-[var(--color-text-secondary)]
        hover:text-[var(--color-text-primary)]
        hover:bg-[var(--color-paper-dark)]
      `,
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
        disabled={disabled}
        aria-label={ariaLabel}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';