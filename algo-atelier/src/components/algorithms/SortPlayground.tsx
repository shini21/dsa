'use client';

import { AppShell } from '@/components/layout/AppShell';
import { useState, useMemo, useCallback } from 'react';
import { Shuffle, ArrowUpDown, ArrowDownUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { PlaybackStatus } from '@/components/ui/StatusIndicator';
import { SortVisualization, Pseudocode, StepExplanation } from '@/components/algorithms/SortVisualization';
import { usePlayback } from '@/hooks/usePlayback';
import { validateInput, generateRandomArray, generateSortedArray, generateReverseSortedArray } from '@/lib/algorithms/bubble-sort';

interface SortPlaygroundProps {
  title: string;
  description: string;
  algorithmName: string;
  algorithmFn: (arr: number[]) => { steps: import('@/lib/algorithms/bubble-sort').SortStep[] };
  pseudocode: string[];
  complexity: {
    time: string;
    timeDetail: string;
    space: string;
    spaceDetail: string;
  };
  getPseudocodeLine: (step: { type: string }) => number;
}

export function SortPlayground({
  title,
  description,
  algorithmName,
  algorithmFn,
  pseudocode,
  complexity,
  getPseudocodeLine
}: SortPlaygroundProps) {
  const [inputValue, setInputValue] = useState('64, 34, 25, 12, 22, 11, 90');
  const [inputError, setInputError] = useState<string | null>(null);

  const initialValidation = useMemo(() => validateInput(inputValue), [inputValue]);
  const initialSteps = useMemo(() => {
    if (!initialValidation.valid) return [];
    return algorithmFn(initialValidation.array).steps;
  }, [initialValidation, algorithmFn]);

  const [playbackState, playbackActions] = usePlayback(initialSteps);
  const currentStep = playbackState.steps[playbackState.currentStepIndex];

  const maxValue = useMemo(() => {
    if (playbackState.steps.length === 0) return 100;
    return Math.max(...playbackState.steps[0].array);
  }, [playbackState.steps]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    const validation = validateInput(value);
    if (validation.valid) {
      setInputError(null);
      const result = algorithmFn(validation.array);
      playbackActions.setSteps(result.steps);
    } else {
      setInputError(validation.error || 'Invalid input');
    }
  }, [playbackActions, algorithmFn]);

  const handleRandomize = useCallback(() => {
    const randomArray = generateRandomArray(7);
    setInputValue(randomArray.join(', '));
    setInputError(null);
    playbackActions.setSteps(algorithmFn(randomArray).steps);
  }, [playbackActions, algorithmFn]);

  const handleSorted = useCallback(() => {
    const sortedArray = generateSortedArray(7);
    setInputValue(sortedArray.join(', '));
    setInputError(null);
    playbackActions.setSteps(algorithmFn(sortedArray).steps);
  }, [playbackActions, algorithmFn]);

  const handleReverseSorted = useCallback(() => {
    const reverseArray = generateReverseSortedArray(7);
    setInputValue(reverseArray.join(', '));
    setInputError(null);
    playbackActions.setSteps(algorithmFn(reverseArray).steps);
  }, [playbackActions, algorithmFn]);

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] mb-4">
            <a href="/" className="hover:text-[var(--color-primary)]">Home</a>
            <span>/</span>
            <a href="/playground" className="hover:text-[var(--color-primary)]">Playground</a>
            <span>/</span>
            <span className="text-[var(--color-text-primary)]">{title}</span>
          </nav>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)] mb-2">{title}</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">{description}</p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Visualization</h2>
              {playbackState.steps.length > 0 && currentStep ? (
                <SortVisualization step={currentStep} maxValue={maxValue} />
              ) : (
                <div className="h-64 flex items-center justify-center text-[var(--color-text-muted)] bg-[var(--color-paper)] rounded-xl">
                  Enter an array to visualize
                </div>
              )}
            </div>

            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Playback Controls</h2>
              <PlaybackStatus
                isPlaying={playbackState.isPlaying}
                currentStep={playbackState.currentStepIndex}
                totalSteps={playbackState.steps.length - 1}
                onPlay={playbackActions.play}
                onPause={playbackActions.pause}
                onNext={playbackActions.next}
                onPrevious={playbackActions.previous}
                onRestart={playbackActions.restart}
                speed={playbackState.speed}
                onSpeedChange={playbackActions.setSpeed}
              />
            </div>

            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Input Array</h2>
              <Input
                value={inputValue}
                onChange={handleInputChange}
                placeholder="Enter comma-separated numbers (1-100)"
                error={inputError || undefined}
                helperText="Maximum 20 elements. Values between 1-100."
              />
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <Button variant="outline" onClick={handleRandomize} icon={<Shuffle className="w-4 h-4" />}>
                  Randomize
                </Button>
                <Button variant="outline" onClick={handleSorted} icon={<ArrowUpDown className="w-4 h-4" />}>
                  Sorted
                </Button>
                <Button variant="outline" onClick={handleReverseSorted} icon={<ArrowDownUp className="w-4 h-4" />}>
                  Reverse Sorted
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Current Operation</h2>
              {currentStep ? (
                <StepExplanation step={currentStep} />
              ) : (
                <p className="text-[var(--color-text-secondary)]">Enter an array to start</p>
              )}
            </div>

            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Pseudocode</h2>
              <div className="font-mono text-sm bg-[var(--color-paper)] rounded-xl p-4 overflow-x-auto">
                <pre className="text-[var(--color-text-primary)]">
                  {pseudocode.map((line, index) => (
                    <span
                      key={index}
                      className={`block transition-all duration-200 ${
                        index === getPseudocodeLine(currentStep)
                          ? 'bg-[var(--color-primary-bg)] text-[var(--color-primary)] rounded px-1 -mx-1 font-semibold'
                          : 'text-[var(--color-text-secondary)]'
                      }`}
                    >
                      {line}
                    </span>
                  ))}
                </pre>
              </div>
            </div>

            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Complexity</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-[var(--color-paper)]">
                  <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">Time</p>
                  <p className="font-mono text-lg font-semibold text-[var(--color-text-primary)]">{complexity.time}</p>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">{complexity.timeDetail}</p>
                </div>
                <div className="p-3 rounded-lg bg-[var(--color-paper)]">
                  <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">Space</p>
                  <p className="font-mono text-lg font-semibold text-[var(--color-text-primary)]">{complexity.space}</p>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">{complexity.spaceDetail}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}