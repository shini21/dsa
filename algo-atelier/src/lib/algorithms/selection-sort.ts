/**
 * Selection Sort Algorithm Implementation
 */

export type SortStepType =
  | 'compare'
  | 'swap'
  | 'mark_sorted'
  | 'mark_current'
  | 'complete'
  | 'mark_min';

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

export function selectionSort(inputArray: number[]): SortResult {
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
    let minIndex = i;

    // Mark current position
    steps.push({
      type: 'mark_current',
      indices: [i],
      array: [...arr],
      description: `Finding minimum for position ${i}`,
      pass: i + 1,
      comparisonCount,
      swapCount,
    });

    for (let j = i + 1; j < n; j++) {
      comparisonCount++;

      // Compare current min with arr[j]
      steps.push({
        type: 'compare',
        indices: [minIndex, j],
        array: [...arr],
        description: `Comparing current minimum ${arr[minIndex]} with ${arr[j]}`,
        pass: i + 1,
        comparisonCount,
        swapCount,
      });

      if (arr[j] < arr[minIndex]) {
        // New minimum found
        steps.push({
          type: 'mark_min',
          indices: [j],
          array: [...arr],
          description: `New minimum found: ${arr[j]} at index ${j}`,
          pass: i + 1,
          comparisonCount,
          swapCount,
        });
        minIndex = j;
      }
    }

    // Swap if needed
    if (minIndex !== i) {
      swapCount++;
      const temp = arr[i];
      arr[i] = arr[minIndex];
      arr[minIndex] = temp;

      steps.push({
        type: 'swap',
        indices: [i, minIndex],
        array: [...arr],
        description: `Swapped ${arr[minIndex]} and ${arr[i]} to put minimum at position ${i}`,
        pass: i + 1,
        comparisonCount,
        swapCount,
      });
    } else {
      steps.push({
        type: 'compare',
        indices: [i],
        array: [...arr],
        description: `Element at position ${i} is already the minimum`,
        pass: i + 1,
        comparisonCount,
        swapCount,
      });
    }

    // Mark as sorted
    steps.push({
      type: 'mark_sorted',
      indices: [i],
      array: [...arr],
      description: `Element ${arr[i]} is now in its final sorted position`,
      pass: i + 1,
      comparisonCount,
      swapCount,
    });
  }

  // Mark last element as sorted
  steps.push({
    type: 'mark_sorted',
    indices: [n - 1],
    array: [...arr],
    description: 'Sorting complete',
    comparisonCount,
    swapCount,
  });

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