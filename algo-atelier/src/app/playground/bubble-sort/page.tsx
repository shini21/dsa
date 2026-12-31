'use client';

import { AppShell } from '@/components/layout/AppShell';
import { useState, useMemo, useCallback } from 'react';
import { Play, Pause, RotateCcw, SkipBack, SkipForward, Shuffle, ArrowUpDown, ArrowDownUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ProgressIndicator } from '@/components/ui/ProgressIndicator';
import { StatusIndicator, PlaybackStatus } from '@/components/ui/StatusIndicator';
import { SortVisualization, Pseudocode, StepExplanation } from '@/components/algorithms/SortVisualization';
import { bubbleSort, validateInput, generateRandomArray, generateSortedArray, generateReverseSortedArray, SortStep } from '@/lib/algorithms/bubble-sort';
import { usePlayback } from '@/hooks/usePlayback';

export default function BubbleSortPlayground() {
  const [inputValue, setInputValue] = useState('64, 34, 25, 12, 22, 11, 90');
  const [inputError, setInputError] = useState<string | null>(null);

  // Generate initial steps
  const initialValidation = useMemo(() => validateInput(inputValue), [inputValue]);
  const initialSteps = useMemo(() => {
    if (!initialValidation.valid) return [];
    return bubbleSort(initialValidation.array).steps;
  }, [initialValidation]);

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
      const result = bubbleSort(validation.array);
      playbackActions.setSteps(result.steps);
    } else {
      setInputError(validation.error || 'Invalid input');
    }
  }, [playbackActions]);

  const handleRandomize = useCallback(() => {
    const randomArray = generateRandomArray(7);
    const newValue = randomArray.join(', ');
    setInputValue(newValue);
    setInputError(null);
    const result = bubbleSort(randomArray);
    playbackActions.setSteps(result.steps);
  }, [playbackActions]);

  const handleSorted = useCallback(() => {
    const sortedArray = generateSortedArray(7);
    const newValue = sortedArray.join(', ');
    setInputValue(newValue);
    setInputError(null);
    const result = bubbleSort(sortedArray);
    playbackActions.setSteps(result.steps);
  }, [playbackActions]);

  const handleReverseSorted = useCallback(() => {
    const reverseArray = generateReverseSortedArray(7);
    const newValue = reverseArray.join(', ');
    setInputValue(newValue);
    setInputError(null);
    const result = bubbleSort(reverseArray);
    playbackActions.setSteps(result.steps);
  }, [playbackActions]);

  // Determine current pseudocode line based on step
  const getCurrentPseudocodeLine = (step: SortStep | undefined): number => {
    if (!step) return 0;
    if (step.type === 'compare' || step.type === 'swap') return 5; // if A[j] > A[j+1] then
    if (step.type === 'mark_sorted') return 3; // for i = 0 to n-1 do:
    if (step.type === 'complete') return 9; // end procedure
    return 1; // procedure bubbleSort
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] mb-4">
            <a href="/" className="hover:text-[var(--color-primary)]">Home</a>
            <span>/</span>
            <a href="/playground" className="hover:text-[var(--color-primary)]">Playground</a>
            <span>/</span>
            <span className="text-[var(--color-text-primary)]">Bubble Sort</span>
          </nav>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)] mb-2">Bubble Sort</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Visualize how Bubble Sort compares adjacent elements and swaps them to sort an array.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* Visualization Panel */}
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

            {/* Controls */}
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

            {/* Input Editor */}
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

          {/* Sidebar Panel */}
          <div className="space-y-6">
            {/* Current Operation */}
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Current Operation</h2>
              {currentStep ? (
                <StepExplanation step={currentStep} />
              ) : (
                <p className="text-[var(--color-text-secondary)]">Enter an array to start visualizing</p>
              )}
            </div>

            {/* Pseudocode */}
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Pseudocode</h2>
              <Pseudocode currentLine={getCurrentPseudocodeLine(currentStep)} />
            </div>

            {/* Complexity */}
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Complexity</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-[var(--color-paper)]">
                  <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">Time</p>
                  <p className="font-mono text-lg font-semibold text-[var(--color-text-primary)]">O(n²)</p>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">Best: O(n) | Avg: O(n²) | Worst: O(n²)</p>
                </div>
                <div className="p-3 rounded-lg bg-[var(--color-paper)]">
                  <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">Space</p>
                  <p className="font-mono text-lg font-semibold text-[var(--color-text-primary)]">O(1)</p>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">In-place sorting</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}