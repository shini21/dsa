/**
 * Bubble Sort Algorithm Implementation
 * Generates deterministic execution steps for visualization
 */

export type SortStepType =
  | 'compare'
  | 'swap'
  | 'mark_sorted'
  | 'mark_current'
  | 'complete';

export interface SortStep {
  type: SortStepType;
  indices: number[];
  array: number[];
  description: string;
  pass?: number;
  comparisonCount?: number;
  swapCount?: number;
}

export interface SortResult {
  steps: SortStep[];
  sortedArray: number[];
  totalComparisons: number;
  totalSwaps: number;
}

export function bubbleSort(inputArray: number[]): SortResult {
  const arr = [...inputArray];
  const n = arr.length;
  const steps: SortStep[] = [];
  let comparisonCount = 0;
  let swapCount = 0;

  // Initial state
  steps.push({
    type: 'mark_current',
    indices: [],
    array: [...arr],
    description: 'Initial array state',
    comparisonCount: 0,
    swapCount: 0,
  });

  for (let i = 0; i < n - 1; i++) {
    // Mark pass start
    steps.push({
      type: 'mark_current',
      indices: [],
      array: [...arr],
      description: `Starting pass ${i + 1} of ${n - 1}`,
      pass: i + 1,
      comparisonCount,
      swapCount,
    });

    for (let j = 0; j < n - i - 1; j++) {
      // Compare step
      comparisonCount++;
      steps.push({
        type: 'compare',
        indices: [j, j + 1],
        array: [...arr],
        description: `Comparing ${arr[j]} and ${arr[j + 1]} at indices ${j} and ${j + 1}`,
        pass: i + 1,
        comparisonCount,
        swapCount,
      });

      if (arr[j] > arr[j + 1]) {
        // Swap step
        swapCount++;
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;

        steps.push({
          type: 'swap',
          indices: [j, j + 1],
          array: [...arr],
          description: `Swapped ${arr[j + 1]} and ${arr[j]} (${arr[j + 1]} > ${arr[j]})`,
          pass: i + 1,
          comparisonCount,
          swapCount,
        });
      } else {
        // No swap needed
        steps.push({
          type: 'compare',
          indices: [j, j + 1],
          array: [...arr],
          description: `No swap needed (${arr[j]} ≤ ${arr[j + 1]})`,
          pass: i + 1,
          comparisonCount,
          swapCount,
        });
      }
    }

    // Mark last element of unsorted portion as sorted
    steps.push({
      type: 'mark_sorted',
      indices: [n - i - 1],
      array: [...arr],
      description: `Element ${arr[n - i - 1]} is now in its final sorted position`,
      pass: i + 1,
      comparisonCount,
      swapCount,
    });
  }

  // Mark first element as sorted (last remaining)
  steps.push({
    type: 'mark_sorted',
    indices: [0],
    array: [...arr],
    description: 'Sorting complete',
    comparisonCount,
    swapCount,
  });

  // Final complete step
  steps.push({
    type: 'complete',
    indices: [],
    array: [...arr],
    description: `Sorting complete! ${comparisonCount} comparisons, ${swapCount} swaps`,
    comparisonCount,
    swapCount,
  });

  return {
    steps,
    sortedArray: arr,
    totalComparisons: comparisonCount,
    totalSwaps: swapCount,
  };
}

export function validateInput(input: string): { valid: boolean; array: number[]; error?: string } {
  const trimmed = input.trim();

  if (!trimmed) {
    return { valid: false, array: [], error: 'Please enter an array of numbers' };
  }

  const parts = trimmed.split(',').map(s => s.trim());
  const numbers: number[] = [];

  for (const part of parts) {
    if (!part) continue;
    const num = parseFloat(part);
    if (isNaN(num)) {
      return { valid: false, array: [], error: `'${part}' is not a valid number` };
    }
    if (!Number.isInteger(num)) {
      return { valid: false, array: [], error: `'${part}' must be an integer` };
    }
    if (num < 1 || num > 100) {
      return { valid: false, array: [], error: `Values must be between 1 and 100` };
    }
    numbers.push(num);
  }

  if (numbers.length === 0) {
    return { valid: false, array: [], error: 'Please enter at least one number' };
  }

  if (numbers.length > 20) {
    return { valid: false, array: [], error: 'Maximum 20 elements allowed for visualization' };
  }

  return { valid: true, array: numbers };
}

export function generateRandomArray(length: number = 7): number[] {
  return Array.from({ length }, () => Math.floor(Math.random() * 100) + 1);
}

export function generateSortedArray(length: number = 7): number[] {
  return Array.from({ length }, (_, i) => i + 1);
}

export function generateReverseSortedArray(length: number = 7): number[] {
  return Array.from({ length }, (_, i) => length - i);
}