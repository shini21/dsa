/**
 * Merge Sort Algorithm Implementation
 */

export type SortStepType =
  | 'compare'
  | 'swap'
  | 'mark_sorted'
  | 'mark_current'
  | 'complete'
  | 'split'
  | 'merge';

export interface SortStep {
  type: SortStepType;
  indices: number[];
  array: number[];
  description: string;
  pass?: number;
  comparisonCount?: number;
  swapCount?: number;
  leftRange?: [number, number];
  rightRange?: [number, number];
}

export interface SortResult {
  steps: SortStep[];
  sortedArray: number[];
  totalComparisons: number;
  totalSwaps: number;
}

function mergeSortHelper(
  arr: number[],
  left: number,
  right: number,
  steps: SortStep[],
  comparisonCount: number,
  swapCount: number
): { arr: number[]; comparisonCount: number; swapCount: number } {
  if (left >= right) return { arr, comparisonCount, swapCount };

  const mid = Math.floor((left + right) / 2);

  // Split step
  steps.push({
    type: 'split',
    indices: [left, mid, right],
    array: [...arr],
    description: `Splitting array [${left}..${right}] into [${left}..${mid}] and [${mid+1}..${right}]`,
    leftRange: [left, mid],
    rightRange: [mid + 1, right],
    comparisonCount,
    swapCount,
  });

  // Recursively sort left half
  const leftResult = mergeSortHelper(arr, left, mid, steps, comparisonCount, swapCount);
  arr = leftResult.arr;
  comparisonCount = leftResult.comparisonCount;
  swapCount = leftResult.swapCount;

  // Recursively sort right half
  const rightResult = mergeSortHelper(arr, mid + 1, right, steps, comparisonCount, swapCount);
  arr = rightResult.arr;
  comparisonCount = rightResult.comparisonCount;
  swapCount = rightResult.swapCount;

  // Merge step
  steps.push({
    type: 'merge',
    indices: [left, mid, right],
    array: [...arr],
    description: `Merging [${left}..${mid}] and [${mid+1}..${right}]`,
    leftRange: [left, mid],
    rightRange: [mid + 1, right],
    comparisonCount,
    swapCount,
  });

  // Merge the two halves
  const leftArr = arr.slice(left, mid + 1);
  const rightArr = arr.slice(mid + 1, right + 1);
  let i = 0, j = 0, k = left;

  while (i < leftArr.length && j < rightArr.length) {
    comparisonCount++;
    steps.push({
      type: 'compare',
      indices: [left + i, mid + 1 + j],
      array: [...arr],
      description: `Comparing ${leftArr[i]} and ${rightArr[j]}`,
      leftRange: [left, mid],
      rightRange: [mid + 1, right],
      comparisonCount,
      swapCount,
    });

    if (leftArr[i] <= rightArr[j]) {
      arr[k] = leftArr[i];
      i++;
    } else {
      arr[k] = rightArr[j];
      j++;
      swapCount++;
      steps.push({
        type: 'swap',
        indices: [k, mid + 1 + j],
        array: [...arr],
        description: `Placed ${rightArr[j]} from right half`,
        leftRange: [left, mid],
        rightRange: [mid + 1, right],
        comparisonCount,
        swapCount,
      });
    }
    k++;
  }

  while (i < leftArr.length) {
    arr[k] = leftArr[i];
    i++;
    k++;
    swapCount++;
  }

  while (j < rightArr.length) {
    arr[k] = rightArr[j];
    j++;
    k++;
    swapCount++;
  }

  // Mark merged range as sorted
  steps.push({
    type: 'mark_sorted',
    indices: Array.from({ length: right - left + 1 }, (_, idx) => left + idx),
    array: [...arr],
    description: `Merged [${left}..${right}] is now sorted`,
    leftRange: [left, mid],
    rightRange: [mid + 1, right],
    comparisonCount,
    swapCount,
  });

  return { arr, comparisonCount, swapCount };
}

export function mergeSort(inputArray: number[]): SortResult {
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

  const result = mergeSortHelper(arr, 0, n - 1, steps, comparisonCount, swapCount);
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