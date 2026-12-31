'use client';

import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/Button';
import { Play, Pause, RotateCcw, SkipBack, SkipForward, SlidersHorizontal } from 'lucide-react';

export default function BubbleSortPlayground() {
  return (
    <AppShell>
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] mb-4">
            <a href="/" className="hover:text-[var(--color-primary)]">Home</a>
            <span>/</span>
            <a href="/playground" className="hover:text-[var(--color-primary)]">Playground</a>
            <span>/</span>
            <span className="text-[var(--color-text-primary)]">Bubble Sort</span>
          </nav>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)] mb-2">Bubble Sort</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Visualize how Bubble Sort compares adjacent elements and swaps them to sort an array.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* Visualization Panel */}
          <div className="space-y-6">
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Visualization</h2>
              <div className="h-64 flex items-end justify-center gap-2 bg-[var(--color-paper)] rounded-lg p-4 relative overflow-hidden">
                {/* Placeholder for visualization */}
                <div className="flex items-end justify-center gap-2 h-full w-full">
                  {[64, 34, 25, 12, 22, 11, 90].map((value, index) => (
                    <div
                      key={index}
                      className="flex-1 max-w-16 transition-all duration-300"
                      style={{
                        height: `${(value / 90) * 100}%`,
                        minHeight: '20px',
                      }}
                    >
                      <div
                        className="w-full h-full bg-[var(--color-primary)] rounded-t relative"
                        style={{ backgroundColor: 'var(--color-viz-default)' }}
                      >
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 text-xs font-mono text-[var(--color-text-primary)]">
                          {value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Playback Controls</h2>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" icon={<RotateCcw className="w-4 h-4" />}>
                    Restart
                  </Button>
                  <Button variant="outline" size="sm" icon={<SkipBack className="w-4 h-4" />}>
                    Previous
                  </Button>
                  <Button size="md" icon={<Play className="w-4 h-4" />} className="bg-[var(--color-primary)]">
                    Play
                  </Button>
                  <Button variant="outline" size="sm" icon={<SkipForward className="w-4 h-4" />}>
                    Next
                  </Button>
                  <Button variant="outline" size="sm" icon={<Pause className="w-4 h-4" />}>
                    Pause
                  </Button>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-[var(--color-text-secondary)]">Speed:</label>
                  <select className="px-3 py-1.5 rounded border border-[var(--color-border-default)] bg-[var(--color-bg)] text-[var(--color-text-primary)] text-sm">
                    <option value="0.5">0.5x</option>
                    <option value="1" selected>1x</option>
                    <option value="2">2x</option>
                    <option value="4">4x</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Input Editor */}
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Input Array</h2>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  defaultValue="64, 34, 25, 12, 22, 11, 90"
                  className="flex-1 min-w-[200px] px-4 py-2 rounded border border-[var(--color-border-default)] bg-[var(--color-bg)] text-[var(--color-text-primary)] text-sm font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  placeholder="Enter comma-separated numbers"
                />
                <Button variant="outline" icon={<SlidersHorizontal className="w-4 h-4" />}>
                  Randomize
                </Button>
                <Button variant="outline">Sorted</Button>
                <Button variant="outline">Reverse</Button>
              </div>
              <p className="text-sm text-[var(--color-text-muted)] mt-2">
                Maximum 20 elements. Values between 1-100.
              </p>
            </div>
          </div>

          {/* Sidebar Panel */}
          <div className="space-y-6">
            {/* Current Operation */}
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Current Operation</h2>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-[var(--color-primary-bg)] border border-[var(--color-primary)]/20">
                  <p className="text-sm font-medium text-[var(--color-primary)] mb-1">Comparing indices 2 and 3</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">Values: 25 and 12</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">25 &gt; 12, so swap needed</p>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-lg bg-[var(--color-paper)]">
                    <p className="text-2xl font-bold text-[var(--color-primary)]">12</p>
                    <p className="text-xs text-[var(--color-text-muted)]">Comparisons</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[var(--color-paper)]">
                    <p className="text-2xl font-bold text-[var(--color-secondary)]">3</p>
                    <p className="text-xs text-[var(--color-text-muted)]">Swaps</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[var(--color-paper)]">
                    <p className="text-2xl font-bold text-[var(--color-accent)]">1</p>
                    <p className="text-xs text-[var(--color-text-muted)]">Pass</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Step Explanation */}
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Step Explanation</h2>
              <div className="prose prose-sm max-w-none text-[var(--color-text-secondary)]">
                <p className="mb-3">
                  <strong className="text-[var(--color-text-primary)]">What's happening:</strong> Bubble Sort compares adjacent elements (25 and 12) and swaps them because 25 &gt; 12.
                </p>
                <p className="mb-3">
                  <strong className="text-[var(--color-text-primary)]">Why:</strong> The algorithm iterates through the array, comparing each pair of adjacent elements. If they're in the wrong order, they're swapped. This "bubbles" larger values toward the end.
                </p>
                <p className="mb-3">
                  <strong className="text-[var(--color-text-primary)]">Current pass:</strong> Pass 1 of 6. After this pass, the largest element (90) will be in its final position at the end.
                </p>
              </div>
            </div>

            {/* Pseudocode */}
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Pseudocode</h2>
              <pre className="bg-[var(--color-paper)] rounded-lg p-4 overflow-x-auto text-sm font-mono text-[var(--color-text-primary)]">
{`procedure bubbleSort(A : list of sortable items)
    n = length(A)
    for i = 0 to n-1 do:
        for j = 0 to n-i-2 do:
            if A[j] > A[j+1] then
                swap(A[j], A[j+1])
            end if
        end for
    end for
end procedure`}
              </pre>
            </div>

            {/* Complexity */}
            <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
              <h2 className="text-h4 mb-4">Complexity</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-[var(--color-paper)]">
                  <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">Time</p>
                  <p className="font-mono text-lg font-semibold text-[var(--color-text-primary)]">O(n²)</p>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">Best: O(n) | Avg: O(n²) | Worst: O(n²)</p>
                </div>
                <div className="p-3 rounded-lg bg-[var(--color-paper)]">
                  <p className="text-xs text-[var(--color-text-muted)] uppercase tracking-wide">Space</p>
                  <p className="font-mono text-lg font-semibold text-[var(--color-text-primary)]">O(1)</p>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">In-place sorting</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}