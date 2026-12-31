'use client';

import { SortPlayground } from '@/components/algorithms/SortPlayground';

export default function QuickSortPlayground() {
  return (
    <SortPlayground
      title="Quick Sort"
      description="Partition around pivot"
      algorithmName="Quick Sort"
      algorithmFn={require('@/lib/algorithms/quick-sort').quickSort}
      pseudocode={[
        'procedure quickSort(A : list of sortable items)',
        '    quickSortHelper(A, 0, length(A) - 1)',
        'end procedure',
        'function quickSortHelper(A, low, high)',
        '    if low < high then',
        '        pivotIndex = partition(A, low, high)',
        '        quickSortHelper(A, low, pivotIndex - 1)',
        '        quickSortHelper(A, pivotIndex + 1, high)',
        '    end if',
        'end function',
        'function partition(A, low, high)',
        '    pivot = A[high]',
        '    i = low - 1',
        '    for j = low to high - 1 do:',
        '        if A[j] < pivot then',
        '            i = i + 1',
        '            swap A[i] and A[j]',
        '        end if',
        '    end for',
        '    swap A[i+1] and A[high]',
        '    return i + 1',
        'end function',
      ]}
      complexity={{ time: 'O(n log n)', timeDetail: 'Best: O(n log n) | Avg: O(n log n) | Worst: O(n²)', space: 'O(log n)', spaceDetail: 'Recursion stack' }}
      getPseudocodeLine={(step) => {
        if (step.type === 'compare' || step.type === 'swap') return 10;
        if (step.type === 'pivot' || step.type === 'partition') return 7;
        if (step.type === 'complete') return 14;
        return 1;
      }}
    />
  );
}