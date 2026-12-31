'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface SearchVisualizationProps {
  step: {
    type: string;
    indices: number[];
    array: number[];
    description: string;
    target: number;
    comparisonCount?: number;
    foundIndex?: number;
    left?: number;
    right?: number;
    mid?: number;
  };
  maxValue: number;
  className?: string;
}

export function SearchVisualization({ step, maxValue, className }: SearchVisualizationProps) {
  const { array, indices, type, left, right, mid, foundIndex } = step;
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn('w-full', className)}>
      <div
        className="flex items-end justify-center gap-1.5 sm:gap-2 h-64 sm:h-72 p-4 bg-[var(--color-paper)] rounded-xl overflow-hidden relative"
        role="img"
        aria-label={`Array visualization: [${array.join(', ')}]`}
      >
        <AnimatePresence mode="popLayout">
          {array.map((value, index) => {
            const heightPercent = (value / maxValue) * 100;
            let state = 'default';

            if (foundIndex !== undefined && index === foundIndex) {
              state = 'found';
            } else if (type === 'compare' && indices.includes(index)) {
              state = 'comparing';
            } else if (type === 'range_update' && indices.includes(index)) {
              state = 'range';
            } else if (mid !== undefined && index === mid) {
              state = 'mid';
            } else if (left !== undefined && right !== undefined && index >= left && index <= right) {
              state = 'in-range';
            } else if (left !== undefined && right !== undefined && (index < left || index > right)) {
              state = 'eliminated';
            }

            return (
              <motion.div
                key={`${index}-${value}-${step.type}`}
                style={{ height: `${heightPercent}%`, minHeight: '20px' }}
                initial={reducedMotion ? { opacity: 1 } : undefined}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scaleY: state === 'comparing' ? 1.1 : state === 'mid' ? 1.05 : state === 'found' ? 1.1 : 1 }}
                exit={reducedMotion ? { opacity: 0 } : undefined}
                transition={reducedMotion ? { duration: 0.1 } : { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <span
                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 text-xs sm:text-sm font-mono font-medium text-[var(--color-text-primary)] whitespace-nowrap"
                  style={{ color: foundIndex !== undefined && index === foundIndex ? 'var(--color-bg)' : type === 'compare' && indices.includes(index) ? 'var(--color-viz-comparing)' : 'var(--color-text-primary)' }}
                >
                  {value}
                </span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 mt-4 pt-4 border-t border-[var(--color-border-default)]">
        <span className="flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)]">
          <span className="w-3 h-3 rounded" style={{ backgroundColor: 'var(--color-viz-default)' }} />
          Unvisited
          <span className="w-3 h-3 rounded ml-3" style={{ backgroundColor: 'var(--color-viz-comparing)' }} />
          Comparing
          <span className="w-3 h-3 rounded ml-3" style={{ backgroundColor: 'var(--color-text-primary)' }} />
          Mid
          <span className="w-3 h-3 rounded ml-3" style={{ backgroundColor: 'var(--color-viz-sorted)' }} />
          Found
          <span className="w-3 h-3 rounded ml-3" style={{ backgroundColor: 'var(--color-viz-eliminated)' }} />
          Eliminated
        </span>
      </div>
    </div>
  );
}