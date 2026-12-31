'use client';

import { SortPlayground } from '@/components/algorithms/SortPlayground';

export default function SelectionSortPlayground() {
  return (
    <SortPlayground
      title="Selection Sort"
      description="Find minimum and place at beginning"
      algorithmName="Selection Sort"
      algorithmFn={require('@/lib/algorithms/selection-sort').selectionSort}
      pseudocode={[
        'procedure selectionSort(A : list of sortable items)',
        '    n = length(A)',
        '    for i = 0 to n-1 do:',
        '        minIndex = i',
        '        for j = i+1 to n-1 do:',
        '            if A[j] < A[minIndex] then',
        '                minIndex = j',
        '            end if',
        '        end for',
        '        swap A[i] and A[minIndex]',
        '    end for',
        'end procedure',
      ]}
      complexity={{ time: 'O(n²)', timeDetail: 'Best: O(n²) | Avg: O(n²) | Worst: O(n²)', space: 'O(1)', spaceDetail: 'In-place sorting' }}
      getPseudocodeLine={(step) => {
        if (step.type === 'compare' || step.type === 'swap') return 5;
        if (step.type === 'mark_sorted') return 3;
        if (step.type === 'complete') return 9;
        return 1;
      }}
    />
  );
}