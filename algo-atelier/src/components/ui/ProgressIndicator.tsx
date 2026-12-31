'use client';

import { cn } from '@/lib/utils';

export interface ProgressIndicatorProps {
  value?: number; // 0-100, undefined = indeterminate
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'accent' | 'secondary';
  className?: string;
  'aria-label'?: string;
}

export function ProgressIndicator({ value, size = 'md', variant = 'primary', className, 'aria-label': ariaLabel }: ProgressIndicatorProps) {
  const isIndeterminate = value === undefined;
  const clampedValue = value !== undefined ? Math.max(0, Math.min(100, value)) : 0;

  const sizeStyles = {
    sm: 'h-1',
    md: 'h-1.5',
    lg: 'h-2',
  };

  const variantStyles = {
    primary: 'bg-[var(--color-primary)]',
    secondary: 'bg-[var(--color-secondary)]',
    accent: 'bg-[var(--color-accent)]',
  };

  const trackStyles = {
    primary: 'bg-[var(--color-primary-bg)]',
    secondary: 'bg-[var(--color-secondary-bg)]',
    accent: 'bg-[var(--color-accent-bg)]',
  };

  return (
    <div
      className={cn('w-full rounded-full overflow-hidden', sizeStyles[size], className)}
      role="progressbar"
      aria-valuenow={isIndeterminate ? undefined : clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel}
    >
      <div
        className={cn(
          'rounded-full transition-all duration-[200ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
          variantStyles[variant],
          trackStyles[variant]
        )}
        style={
          isIndeterminate
            ? { width: '30%', animation: 'indeterminate 1.5s ease-in-out infinite' }
            : { width: `${clampedValue}%` }
        }
      />
      <style jsx>{`
        @keyframes indeterminate {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
}

export interface CircularProgressProps {
  value?: number; // 0-100, undefined = indeterminate
  size?: number; // diameter in px
  strokeWidth?: number;
  variant?: 'primary' | 'accent';
  className?: string;
  'aria-label'?: string;
}

export function CircularProgress({ value, size = 48, strokeWidth = 4, variant = 'primary', className, 'aria-label': ariaLabel }: CircularProgressProps) {
  const isIndeterminate = value === undefined;
  const clampedValue = value !== undefined ? Math.max(0, Math.min(100, value)) : 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clampedValue / 100);

  const variantStyles = {
    primary: 'stroke-[var(--color-primary)]',
    accent: 'stroke-[var(--color-accent)]',
  };

  const trackStyles = {
    primary: 'stroke-[var(--color-primary-bg)]',
    accent: 'stroke-[var(--color-accent-bg)]',
  };

  return (
    <svg
      className={cn('transform -rotate-90', className)}
      width={size}
      height={size}
      role="progressbar"
      aria-valuenow={isIndeterminate ? undefined : clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel}
    >
      <circle
        className={cn('fill-none', trackStyles[variant])}
        strokeWidth={strokeWidth}
        r={radius}
        cx={size / 2}
        cy={size / 2}
      />
      <circle
        className={cn('fill-none transition-all duration-[200ms] ease-[cubic-bezier(0.4,0,0.2,1)]', variantStyles[variant])}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={isIndeterminate ? 0 : offset}
        strokeLinecap="round"
        r={radius}
        cx={size / 2}
        cy={size / 2}
        style={isIndeterminate ? { animation: 'spin 1.5s linear infinite', transformOrigin: 'center' } : {}}
      />
      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </svg>
  );
}