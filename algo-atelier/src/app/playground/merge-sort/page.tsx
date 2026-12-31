'use client';

import { SortPlayground } from '@/components/algorithms/SortPlayground';

export default function MergeSortPlayground() {
  return (
    <SortPlayground
      title="Merge Sort"
      description="Divide and conquer with merging"
      algorithmName="Merge Sort"
      algorithmFn={require('@/lib/algorithms/merge-sort').mergeSort}
      pseudocode={[
        'procedure mergeSort(A : list of sortable items)',
        '    if length(A) <= 1 then',
        '        return A',
        '    end if',
        '    mid = length(A) / 2',
        '    left = mergeSort(A[:mid])',
        '    right = mergeSort(A[mid:])',
        '    return merge(left, right)',
        'end procedure',
      ]}
      complexity={{ time: 'O(n log n)', timeDetail: 'Best: O(n log n) | Avg: O(n log n) | Worst: O(n log n)', space: 'O(n)', spaceDetail: 'Requires auxiliary array' }}
      getPseudocodeLine={(step) => {
        if (step.type === 'compare' || step.type === 'merge') return 8;
        if (step.type === 'split') return 3;
        if (step.type === 'complete') return 9;
        return 1;
      }}
    />
  );
}