/**
 * Insertion Sort Algorithm Implementation
 */

export type SortStepType =
  | 'compare'
  | 'swap'
  | 'mark_sorted'
  | 'mark_current'
  | 'complete'
  | 'shift';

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

export function insertionSort(inputArray: number[]): SortResult {
  const arr = [...inputArray];
  const n = arr.length;
  const steps: SortStep[] = [];
  let comparisonCount = 0;
  let swapCount = 0;

  // Initial state
  steps.push({
    type: 'mark_sorted',
    indices: [0],
    array: [...arr],
    description: 'First element is considered sorted',
    comparisonCount: 0,
    swapCount: 0,
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    // Mark current element being inserted
    steps.push({
      type: 'mark_current',
      indices: [i],
      array: [...arr],
      description: `Inserting ${key} into sorted portion`,
      pass: i,
      comparisonCount,
      swapCount,
    });

    // Shift elements greater than key
    while (j >= 0 && arr[j] > key) {
      comparisonCount++;
      swapCount++;

      steps.push({
        type: 'compare',
        indices: [j, j + 1],
        array: [...arr],
        description: `Comparing ${arr[j]} with key ${key}`,
        pass: i,
        comparisonCount,
        swapCount,
      });

      arr[j + 1] = arr[j];

      steps.push({
        type: 'shift',
        indices: [j, j + 1],
        array: [...arr],
        description: `Shifted ${arr[j]} right to make room`,
        pass: i,
        comparisonCount,
        swapCount,
      });

      j--;
    }

    // If we exited without comparing (j < 0), add a comparison step
    if (j >= 0) {
      comparisonCount++;
      steps.push({
        type: 'compare',
        indices: [j, j + 1],
        array: [...arr],
        description: `Comparing ${arr[j]} with key ${key}`,
        pass: i,
        comparisonCount,
        swapCount,
      });
    }

    // Insert key at correct position
    arr[j + 1] = key;

    steps.push({
      type: 'swap',
      indices: [j + 1],
      array: [...arr],
      description: `Inserted ${key} at position ${j + 1}`,
      pass: i,
      comparisonCount,
      swapCount,
    });

    // Mark sorted portion
    steps.push({
      type: 'mark_sorted',
      indices: Array.from({ length: i + 1 }, (_, k) => k),
      array: [...arr],
      description: `First ${i + 1} elements are now sorted`,
      pass: i,
      comparisonCount,
      swapCount,
    });
  }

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