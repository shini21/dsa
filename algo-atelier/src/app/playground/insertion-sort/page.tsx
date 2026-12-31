'use client';

import { SortPlayground } from '@/components/algorithms/SortPlayground';

export default function InsertionSortPlayground() {
  return (
    <SortPlayground
      title="Insertion Sort"
      description="Build sorted array one element at a time"
      algorithmName="Insertion Sort"
      algorithmFn={require('@/lib/algorithms/insertion-sort').insertionSort}
      pseudocode={[
        'procedure insertionSort(A : list of sortable items)',
        '    for i = 1 to length(A) - 1 do:',
        '        key = A[i]',
        '        j = i - 1',
        '        while j >= 0 and A[j] > key do:',
        '            A[j+1] = A[j]',
        '            j = j - 1',
        '        end while',
        '        A[j+1] = key',
        '    end for',
        'end procedure',
      ]}
      complexity={{ time: 'O(n²)', timeDetail: 'Best: O(n) | Avg: O(n²) | Worst: O(n²)', space: 'O(1)', spaceDetail: 'In-place sorting' }}
      getPseudocodeLine={(step) => {
        if (step.type === 'compare' || step.type === 'shift') return 6;
        if (step.type === 'mark_sorted') return 3;
        if (step.type === 'complete') return 9;
        return 1;
      }}
    />
  );
}