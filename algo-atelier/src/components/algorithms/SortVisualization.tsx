'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SortStep } from '@/lib/algorithms/bubble-sort';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { transitions } from '@/lib/motion';

interface SortVisualizationProps {
  step: SortStep;
  maxValue: number;
  className?: string;
}

export function SortVisualization({ step, maxValue, className }: SortVisualizationProps) {
  const { array, indices, type } = step;
  const reducedMotion = useReducedMotion();

  // Determine the state of each element
  const getElementState = (index: number) => {
    if (indices.includes(index)) {
      if (type === 'swap') return 'swapping';
      if (type === 'compare') return 'comparing';
      if (type === 'mark_sorted') return 'sorted';
      if (type === 'mark_current') return 'current';
    }
    return 'default';
  };

  const getAnimateProps = (state: string) => {
    const baseTransition = reducedMotion ? transitions.fast : transitions.springBouncy;
    const color = getColorForState(state);

    switch (state) {
      case 'comparing':
        return {
          backgroundColor: color,
          scaleY: 1.05,
          transition: baseTransition,
        };
      case 'swapping':
        return {
          backgroundColor: color,
          scaleY: 1.1,
          transition: baseTransition,
        };
      case 'sorted':
        return {
          backgroundColor: color,
          scale: 1,
          transition: baseTransition,
        };
      case 'current':
        return {
          backgroundColor: color,
          scale: 1,
          transition: baseTransition,
        };
      default:
        return {
          backgroundColor: color,
          scale: 1,
          transition: baseTransition,
        };
    }
  };

  const getColorForState = (state: string): string => {
    switch (state) {
      case 'comparing': return 'var(--color-viz-comparing)';
      case 'swapping': return 'var(--color-viz-swapping)';
      case 'sorted': return 'var(--color-viz-sorted)';
      case 'current': return 'var(--color-viz-current)';
      default: return 'var(--color-viz-default)';
    }
  };

  return (
    <div className={cn('w-full', className)}>
      <div
        className="flex items-end justify-center gap-1.5 sm:gap-2 h-64 sm:h-72 p-4 bg-[var(--color-paper)] rounded-xl overflow-hidden relative"
        role="img"
        aria-label={`Array visualization: [${array.join(', ')}]`}
      >
        <AnimatePresence mode="popLayout">
          {array.map((value, index) => {
            const state = getElementState(index);
            const heightPercent = (value / maxValue) * 100;

            return (
              <motion.div
                key={`${index}-${value}-${step.type}`}
                layout
                className="flex flex-col items-center flex-1 min-w-0"
                style={{ height: `${heightPercent}%`, minHeight: '20px' }}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.8, y: 20 }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: -20 }}
                transition={reducedMotion ? transitions.fast : { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <motion.div
                  className="w-full rounded-t relative overflow-hidden"
                  style={{
                    height: '100%',
                    transformOrigin: 'bottom',
                  }}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scaleY: 0.5 }}
                  animate={getAnimateProps(state)}
                  transition={reducedMotion ? transitions.fast : transitions.springBouncy}
                >
                  <span
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 text-xs sm:text-sm font-mono font-medium text-[var(--color-text-primary)] whitespace-nowrap"
                    style={{ color: state === 'swapping' ? 'var(--color-bg)' : 'var(--color-text-primary)' }}
                  >
                    {value}
                  </span>
                </motion.div>
                <span className="mt-2 text-xs text-[var(--color-text-muted)] font-mono">{index}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-4 pt-4 border-t border-[var(--color-border-default)]">
        <LegendItem color="var(--color-viz-default)" label="Unvisited" />
        <LegendItem color="var(--color-viz-comparing)" label="Comparing" />
        <LegendItem color="var(--color-viz-swapping)" label="Swapping" />
        <LegendItem color="var(--color-viz-sorted)" label="Sorted" />
      </div>
    </div>
  );
}

interface LegendItemProps {
  color: string;
  label: string;
}

function LegendItem({ color, label }: LegendItemProps) {
  return (
    <span className="flex items-center gap-1.5 text-sm text-[var(--color-text-secondary)]">
      <span
        className="w-3 h-3 sm:w-4 sm:h-4 rounded"
        style={{ backgroundColor: color }}
      />
      {label}
    </span>
  );
}

interface PseudocodeProps {
  currentLine?: number;
  className?: string;
}

const bubbleSortPseudocode = [
  'procedure bubbleSort(A : list of sortable items)',
  '    n = length(A)',
  '    for i = 0 to n-1 do:',
  '        for j = 0 to n-i-2 do:',
  '            if A[j] > A[j+1] then',
  '                swap(A[j], A[j+1])',
  '            end if',
  '        end for',
  '    end for',
  'end procedure',
];

export function Pseudocode({ currentLine, className }: PseudocodeProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn('font-mono text-sm bg-[var(--color-paper)] rounded-xl p-4 overflow-x-auto', className)}>
      <pre className="text-[var(--color-text-primary)]">
        {bubbleSortPseudocode.map((line, index) => (
          <motion.span
            key={index}
            className={cn(
              'block transition-all duration-200',
              index === currentLine
                ? 'bg-[var(--color-primary-bg)] text-[var(--color-primary)] rounded px-1 -mx-1 font-semibold'
                : 'text-[var(--color-text-secondary)]'
            )}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            transition={reducedMotion ? { duration: 0 } : { delay: index * 0.05, duration: 200 }}
          >
            {line}
          </motion.span>
        ))}
      </pre>
    </div>
  );
}

interface StepExplanationProps {
  step: SortStep;
  className?: string;
}

export function StepExplanation({ step, className }: StepExplanationProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn('bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5', className)}
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
    >
      <h3 className="font-semibold text-[var(--color-text-primary)] mb-3">What's Happening</h3>
      <p className="text-[var(--color-text-secondary)] leading-relaxed">{step.description}</p>

      {step.pass && (
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <span className="px-2 py-1 rounded bg-[var(--color-primary-bg)] text-[var(--color-primary)] font-medium">
            Pass {step.pass}
          </span>
          {step.comparisonCount !== undefined && (
            <span className="text-[var(--color-text-secondary)]">
              Comparisons: <span className="font-mono font-semibold text-[var(--color-primary)]">{step.comparisonCount}</span>
            </span>
          )}
          {step.swapCount !== undefined && (
            <span className="text-[var(--color-text-secondary)]">
              Swaps: <span className="font-mono font-semibold text-[var(--color-secondary)]">{step.swapCount}</span>
            </span>
          )}
        </div>
      )}
    </motion.div>
  );
}