'use client';

import { cn } from '@/lib/utils';

export type Status = 'idle' | 'running' | 'paused' | 'complete' | 'error';

export interface StatusIndicatorProps {
  status: Status;
  variant?: 'dot' | 'pill' | 'badge';
  label?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const statusColors: Record<Status, string> = {
  idle: 'var(--color-text-muted)',
  running: 'var(--color-primary)',
  paused: 'var(--color-secondary)',
  complete: 'var(--color-accent)',
  error: 'var(--color-error)',
};

const statusLabels: Record<Status, string> = {
  idle: 'Ready',
  running: 'Running',
  paused: 'Paused',
  complete: 'Complete',
  error: 'Error',
};

export function StatusIndicator({ status, variant = 'dot', label, className, size = 'md' }: StatusIndicatorProps) {
  const displayLabel = label || statusLabels[status];
  const color = statusColors[status];

  const sizeStyles = {
    sm: { dot: 'w-1.5 h-1.5', pill: 'px-2 py-0.5 text-xs', badge: 'px-2 py-0.5 text-xs' },
    md: { dot: 'w-2 h-2', pill: 'px-2.5 py-1 text-sm', badge: 'px-2.5 py-1 text-sm' },
    lg: { dot: 'w-3 h-3', pill: 'px-3 py-1.5 text-base', badge: 'px-3 py-1.5 text-base' },
  };

  const variantStyles = {
    dot: `
      inline-flex items-center gap-1.5
    `,
    pill: `
      inline-flex items-center gap-1.5 rounded-full
      bg-[color-mix(in_srgb,${color} 15%,transparent)]
      text-[${color}]
      font-medium
    `,
    badge: `
      inline-flex items-center gap-1.5 rounded-md
      bg-[color-mix(in_srgb,${color} 15%,transparent)]
      text-[${color}]
      font-medium border
      border-[color-mix(in_srgb,${color} 30%,transparent)]
    `,
  };

  if (variant === 'dot') {
    return (
      <span className={cn('inline-flex items-center gap-1.5', className)} aria-label={displayLabel}>
        <span
          className={cn('rounded-full transition-colors', sizeStyles[size].dot)}
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
        {displayLabel && <span className="text-sm text-[var(--color-text-secondary)]">{displayLabel}</span>}
      </span>
    );
  }

  return (
    <span
      className={cn(variantStyles[variant], sizeStyles[size][variant], className)}
      style={{ backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)`, color: color, borderColor: `color-mix(in srgb, ${color} 30%, transparent)` } as React.CSSProperties}
      aria-label={displayLabel}
    >
      <span
        className="rounded-full"
        style={{
          width: size === 'sm' ? 6 : size === 'md' ? 8 : 10,
          height: size === 'sm' ? 6 : size === 'md' ? 8 : 10,
          backgroundColor: color,
        }}
        aria-hidden="true"
      />
      {displayLabel}
    </span>
  );
}

export interface PlaybackStatusProps {
  isPlaying: boolean;
  currentStep: number;
  totalSteps: number;
  onPlay: () => void;
  onPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onRestart: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  className?: string;
}

export function PlaybackStatus({
  isPlaying,
  currentStep,
  totalSteps,
  onPlay,
  onPause,
  onNext,
  onPrevious,
  onRestart,
  speed,
  onSpeedChange,
  className,
}: PlaybackStatusProps) {
  const speeds = [0.5, 1, 2, 4];

  return (
    <div className={cn('flex items-center gap-3 flex-wrap', className)}>
      <div className="flex items-center gap-1">
        <button
          onClick={onRestart}
          className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
          aria-label="Restart"
          title="Restart"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
        </button>
        <button
          onClick={onPrevious}
          className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
          aria-label="Previous step"
          title="Previous step"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="19 20 9 12 19 4 19 20" />
            <line x1="5" y1="19" x2="5" y2="5" />
          </svg>
        </button>
        {isPlaying ? (
          <button
            onClick={onPause}
            className="p-2 rounded-lg bg-[var(--color-primary)] text-[var(--color-bg)] hover:bg-[var(--color-primary-hover)] transition-colors"
            aria-label="Pause"
            title="Pause"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          </button>
        ) : (
          <button
            onClick={onPlay}
            className="p-2 rounded-lg bg-[var(--color-primary)] text-[var(--color-bg)] hover:bg-[var(--color-primary-hover)] transition-colors"
            aria-label="Play"
            title="Play"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          </button>
        )}
        <button
          onClick={onNext}
          className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
          aria-label="Next step"
          title="Next step"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="5 4 15 12 5 20 5 4" />
            <line x1="19" y1="5" x2="19" y2="19" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-[var(--color-paper-dark)]">
        <span className="text-sm font-mono text-[var(--color-text-primary)]" aria-label="Current step">
          {currentStep} / {totalSteps}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm text-[var(--color-text-secondary)]" htmlFor="speed-select">Speed</label>
        <select
          id="speed-select"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="px-2 py-1 text-sm rounded border border-[var(--color-border-default)] bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          {speeds.map((s) => (
            <option key={s} value={s}>
              {s}x
            </option>
          ))}
        </select>
      </div>

      <StatusIndicator
        status={isPlaying ? 'running' : currentStep === totalSteps ? 'complete' : currentStep === 0 ? 'idle' : 'paused'}
        variant="pill"
        size="sm"
      />
    </div>
  );
}