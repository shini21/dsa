/**
 * Binary Search Algorithm Implementation
 */

export type SearchStepType =
  | 'compare'
  | 'found'
  | 'not_found'
  | 'current'
  | 'complete'
  | 'range_update';

export interface SearchStep {
  type: SearchStepType;
  indices: number[];
  array: number[];
  description: string;
  target: number;
  comparisonCount?: number;
  foundIndex?: number;
  left?: number;
  right?: number;
  mid?: number;
}

export interface SearchResult {
  steps: SearchStep[];
  found: boolean;
  index: number;
  totalComparisons: number;
}

export function binarySearch(inputArray: number[], target: number): SearchResult {
  const arr = [...inputArray];
  const n = arr.length;
  const steps: SearchStep[] = [];
  let comparisonCount = 0;
  let left = 0;
  let right = n - 1;

  // Validate sorted input
  for (let i = 1; i < n; i++) {
    if (arr[i - 1] > arr[i]) {
      steps.push({
        type: 'not_found',
        indices: [],
        array: [...arr],
        description: 'Error: Binary search requires a sorted array',
        target,
        comparisonCount: 0,
      });
      return {
        steps,
        found: false,
        index: -1,
        totalComparisons: 0,
      };
    }
  }

  steps.push({
    type: 'current',
    indices: [],
    array: [...arr],
    description: `Starting binary search for ${target} in sorted array`,
    target,
    comparisonCount: 0,
    left,
    right,
  });

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    comparisonCount++;

    steps.push({
      type: 'compare',
      indices: [mid],
      array: [...arr],
      description: `Middle index ${mid}: ${arr[mid]} ${arr[mid] === target ? '==' : arr[mid] < target ? '<' : '>'} ${target}`,
      target,
      comparisonCount,
      left,
      right,
      mid,
    });

    if (arr[mid] === target) {
      steps.push({
        type: 'found',
        indices: [mid],
        array: [...arr],
        description: `Found ${target} at index ${mid}`,
        target,
        comparisonCount,
        foundIndex: mid,
        left,
        right,
        mid,
      });

      steps.push({
        type: 'complete',
        indices: [mid],
        array: [...arr],
        description: `Search complete! Found at index ${mid} after ${comparisonCount} comparisons`,
        target,
        comparisonCount,
        foundIndex: mid,
        left,
        right,
        mid,
      });

      return {
        steps,
        found: true,
        index: mid,
        totalComparisons: comparisonCount,
      };
    } else if (arr[mid] < target) {
      // Search right half
      steps.push({
        type: 'range_update',
        indices: [mid + 1, right],
        array: [...arr],
        description: `${arr[mid]} < ${target}, searching right half [${mid + 1}..${right}]`,
        target,
        comparisonCount,
        left: mid + 1,
        right,
        mid,
      });
      left = mid + 1;
    } else {
      // Search left half
      steps.push({
        type: 'range_update',
        indices: [left, mid - 1],
        array: [...arr],
        description: `${arr[mid]} > ${target}, searching left half [${left}..${mid - 1}]`,
        target,
        comparisonCount,
        left,
        right: mid - 1,
        mid,
      });
      right = mid - 1;
    }
  }

  steps.push({
    type: 'not_found',
    indices: [],
    array: [...arr],
    description: `${target} not found in array`,
    target,
    comparisonCount,
    left,
    right,
  });

  steps.push({
    type: 'complete',
    indices: [],
    array: [...arr],
    description: `Search complete! ${target} not found after ${comparisonCount} comparisons`,
    target,
    comparisonCount,
    left,
    right,
  });

  return {
    steps,
    found: false,
    index: -1,
    totalComparisons: comparisonCount,
  };
}