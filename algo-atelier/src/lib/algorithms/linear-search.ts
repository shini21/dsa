/**
 * Linear Search Algorithm Implementation
 */

export type SearchStepType =
  | 'compare'
  | 'found'
  | 'not_found'
  | 'current'
  | 'complete';

export interface SearchStep {
  type: SearchStepType;
  indices: number[];
  array: number[];
  description: string;
  target: number;
  comparisonCount?: number;
  foundIndex?: number;
}

export interface SearchResult {
  steps: SearchStep[];
  found: boolean;
  index: number;
  totalComparisons: number;
}

export function linearSearch(inputArray: number[], target: number): SearchResult {
  const arr = [...inputArray];
  const n = arr.length;
  const steps: SearchStep[] = [];
  let comparisonCount = 0;

  steps.push({
    type: 'current',
    indices: [],
    array: [...arr],
    description: `Starting linear search for ${target}`,
    target,
    comparisonCount: 0,
  });

  for (let i = 0; i < n; i++) {
    comparisonCount++;
    steps.push({
      type: 'compare',
      indices: [i],
      array: [...arr],
      description: `Checking index ${i}: ${arr[i]} ${arr[i] === target ? '==' : '!='} ${target}`,
      target,
      comparisonCount,
    });

    if (arr[i] === target) {
      steps.push({
        type: 'found',
        indices: [i],
        array: [...arr],
        description: `Found ${target} at index ${i}`,
        target,
        comparisonCount,
        foundIndex: i,
      });

      steps.push({
        type: 'complete',
        indices: [i],
        array: [...arr],
        description: `Search complete! Found at index ${i} after ${comparisonCount} comparisons`,
        target,
        comparisonCount,
        foundIndex: i,
      });

      return {
        steps,
        found: true,
        index: i,
        totalComparisons: comparisonCount,
      };
    }
  }

  steps.push({
    type: 'not_found',
    indices: [],
    array: [...arr],
    description: `${target} not found in array`,
    target,
    comparisonCount,
  });

  steps.push({
    type: 'complete',
    indices: [],
    array: [...arr],
    description: `Search complete! ${target} not found after ${comparisonCount} comparisons`,
    target,
    comparisonCount,
  });

  return {
    steps,
    found: false,
    index: -1,
    totalComparisons: comparisonCount,
  };
}