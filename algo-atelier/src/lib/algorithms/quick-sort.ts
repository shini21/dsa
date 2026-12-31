/**
 * Quick Sort Algorithm Implementation
 */

export type SortStepType =
  | 'compare'
  | 'swap'
  | 'mark_sorted'
  | 'mark_current'
  | 'complete'
  | 'pivot'
  | 'partition';

export interface SortStep {
  type: SortStepType;
  indices: number[];
  array: number[];
  description: string;
  pass?: number;
  comparisonCount?: number;
  swapCount?: number;
  pivotIndex?: number;
  leftRange?: [number, number];
  rightRange?: [number, number];
}

export interface SortResult {
  steps: SortStep[];
  sortedArray: number[];
  totalComparisons: number;
  totalSwaps: number;
}

function quickSortHelper(
  arr: number[],
  low: number,
  high: number,
  steps: SortStep[],
  comparisonCount: number,
  swapCount: number
): { arr: number[]; comparisonCount: number; swapCount: number } {
  if (low < high) {
    // Partition step
    steps.push({
      type: 'partition',
      indices: [low, high],
      array: [...arr],
      description: `Partitioning array [${low}..${high}]`,
      leftRange: [low, high],
      comparisonCount,
      swapCount,
    });

    // Choose pivot (last element)
    const pivot = arr[high];
    steps.push({
      type: 'pivot',
      indices: [high],
      array: [...arr],
      description: `Pivot chosen: ${pivot} at index ${high}`,
      pivotIndex: high,
      comparisonCount,
      swapCount,
    });

    let i = low - 1;

    for (let j = low; j < high; j++) {
      comparisonCount++;
      steps.push({
        type: 'compare',
        indices: [j, high],
        array: [...arr],
        description: `Comparing ${arr[j]} with pivot ${pivot}`,
        pivotIndex: high,
        comparisonCount,
        swapCount,
      });

      if (arr[j] < pivot) {
        i++;
        if (i !== j) {
          swapCount++;
          const temp = arr[i];
          arr[i] = arr[j];
          arr[j] = temp;

          steps.push({
            type: 'swap',
            indices: [i, j],
            array: [...arr],
            description: `Swapped ${arr[j]} and ${arr[i]} (${arr[j]} < pivot)`,
            pivotIndex: high,
            comparisonCount,
            swapCount,
          });
        }
      } else {
        steps.push({
          type: 'compare',
          indices: [j, high],
          array: [...arr],
          description: `${arr[j]} >= pivot, no swap needed`,
          pivotIndex: high,
          comparisonCount,
          swapCount,
        });
      }
    }

    // Place pivot in correct position
    const pivotPos = i + 1;
    if (pivotPos !== high) {
      swapCount++;
      const temp = arr[pivotPos];
      arr[pivotPos] = arr[high];
      arr[high] = temp;

      steps.push({
        type: 'swap',
        indices: [pivotPos, high],
        array: [...arr],
        description: `Pivot ${pivot} placed at index ${pivotPos}`,
        pivotIndex: pivotPos,
        comparisonCount,
        swapCount,
      });
    }

    // Mark pivot as sorted
    steps.push({
      type: 'mark_sorted',
      indices: [pivotPos],
      array: [...arr],
      description: `Pivot ${arr[pivotPos]} is in final position`,
      pivotIndex: pivotPos,
      comparisonCount,
      swapCount,
    });

    // Recursively sort left partition
    if (low < pivotPos - 1) {
      const leftResult = quickSortHelper(arr, low, pivotPos - 1, steps, comparisonCount, swapCount);
      arr = leftResult.arr;
      comparisonCount = leftResult.comparisonCount;
      swapCount = leftResult.swapCount;
    }

    // Recursively sort right partition
    if (pivotPos + 1 < high) {
      const rightResult = quickSortHelper(arr, pivotPos + 1, high, steps, comparisonCount, swapCount);
      arr = rightResult.arr;
      comparisonCount = rightResult.comparisonCount;
      swapCount = rightResult.swapCount;
    }
  }

  return { arr, comparisonCount, swapCount };
}

export function quickSort(inputArray: number[]): SortResult {
  let arr = [...inputArray];
  const n = arr.length;
  const steps: SortStep[] = [];
  let comparisonCount = 0;
  let swapCount = 0;

  steps.push({
    type: 'mark_current',
    indices: [],
    array: [...arr],
    description: 'Initial array state',
    comparisonCount: 0,
    swapCount: 0,
  });

  const result = quickSortHelper(arr, 0, n - 1, steps, comparisonCount, swapCount);
  arr = result.arr;
  comparisonCount = result.comparisonCount;
  swapCount = result.swapCount;

  // Mark all as sorted
  steps.push({
    type: 'mark_sorted',
    indices: Array.from({ length: n }, (_, i) => i),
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