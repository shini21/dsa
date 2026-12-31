'use client';

import { AppShell } from '@/components/layout/AppShell';
import Link from 'next/link';
import { Play, Zap, Target, Database, BookOpen, GitBranch, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

const playgrounds = [
  { href: '/playground/bubble-sort', title: 'Bubble Sort', desc: 'Compare and swap adjacent elements', category: 'Sorting', icon: Zap, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', available: true },
  { href: '/playground/selection-sort', title: 'Selection Sort', desc: 'Find minimum, place at front', category: 'Sorting', icon: Zap, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', available: false },
  { href: '/playground/insertion-sort', title: 'Insertion Sort', desc: 'Build sorted array incrementally', category: 'Sorting', icon: Zap, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', available: false },
  { href: '/playground/merge-sort', title: 'Merge Sort', desc: 'Divide, conquer, and merge', category: 'Sorting', icon: Zap, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', available: false },
  { href: '/playground/quick-sort', title: 'Quick Sort', desc: 'Partition around pivot', category: 'Sorting', icon: Zap, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', available: false },
  { href: '/playground/linear-search', title: 'Linear Search', desc: 'Sequential search', category: 'Searching', icon: Target, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)', available: false },
  { href: '/playground/binary-search', title: 'Binary Search', desc: 'Logarithmic search on sorted data', category: 'Searching', icon: Target, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)', available: false },
  { href: '/playground/stack-basics', title: 'Stack Basics', desc: 'Push, pop, peek operations', category: 'Data Structures', icon: BookOpen, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', available: false },
  { href: '/playground/queue-basics', title: 'Queue Basics', desc: 'Enqueue, dequeue operations', category: 'Data Structures', icon: Play, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)', available: false },
  { href: '/playground/bst-basics', title: 'Binary Search Tree', desc: 'Tree insertion and search', category: 'Data Structures', icon: Database, color: 'var(--color-accent)', bg: 'var(--color-accent-bg)', available: false },
  { href: '/playground/bfs', title: 'Breadth-First Search', desc: 'Level-order graph traversal', category: 'Graphs', icon: Zap, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)', available: false },
  { href: '/playground/dfs', title: 'Depth-First Search', desc: 'Recursive graph traversal', category: 'Graphs', icon: Zap, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)', available: false },
];

export default function PlaygroundIndex() {
  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-8">
        <header>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)]">Algorithm Playground</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Interactive visualizations for algorithms and data structures.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {playgrounds.map((pg) => (
            <Link
              key={pg.href}
              href={pg.href}
              className={cn(
                'group bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:shadow-md transition-all duration-200',
                pg.available
                  ? 'hover:border-[var(--color-primary)]/50 cursor-pointer'
                  : 'opacity-50 cursor-not-allowed'
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="p-3 rounded-xl" style={{ backgroundColor: pg.bg, opacity: pg.available ? 1 : 0.5 }}>
                  <pg.icon className="w-6 h-6" style={{ color: pg.color }} />
                </div>
                {!pg.available && (
                  <span className="px-2 py-0.5 text-xs font-medium rounded bg-[var(--color-paper)] text-[var(--color-text-muted)]">
                    Coming Soon
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-primary)] transition-colors">
                {pg.title}
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)] mb-3">{pg.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs px-2 py-0.5 rounded bg-[var(--color-paper)] text-[var(--color-text-muted)] capitalize">
                  {pg.category}
                </span>
                {pg.available && (
                  <Button variant="ghost" size="sm" icon={<ChevronRight className="w-3 h-3" />}>
                    Open
                  </Button>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}