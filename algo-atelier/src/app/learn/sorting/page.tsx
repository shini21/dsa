'use client';

import { AppShell } from '@/components/layout/AppShell';
import { Play, Zap, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

const sortingLessons = [
  { id: 'bubble-sort', title: 'Bubble Sort', description: 'Simple comparison-based sorting', difficulty: 'Beginner', duration: '10 min', completed: true },
  { id: 'selection-sort', title: 'Selection Sort', description: 'Find minimum and place at beginning', difficulty: 'Beginner', duration: '10 min', completed: false },
  { id: 'insertion-sort', title: 'Insertion Sort', description: 'Build sorted array one element at a time', difficulty: 'Beginner', duration: '12 min', completed: false },
  { id: 'merge-sort', title: 'Merge Sort', description: 'Divide and conquer with merging', difficulty: 'Intermediate', duration: '15 min', completed: false },
  { id: 'quick-sort', title: 'Quick Sort', description: 'Partition around pivot', difficulty: 'Intermediate', duration: '15 min', completed: false },
];

export default function SortingPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-2">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            <a href="/" className="hover:text-[var(--color-primary)]">Home</a>
            <span>/</span>
            <a href="/learn" className="hover:text-[var(--color-primary)]">Learn</a>
            <span>/</span>
            <span className="text-[var(--color-text-primary)]">Sorting</span>
          </nav>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)]">Sorting Algorithms</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Master the fundamental sorting techniques that form the backbone of computer science.
          </p>
        </header>

        <div className="space-y-4">
          {sortingLessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/playground/${lesson.id}`}
              className="group flex items-center gap-4 p-4 bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl hover:border-[var(--color-primary)]/50 hover:shadow-md transition-all duration-200"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[var(--color-primary-bg)] flex items-center justify-center">
                <Zap className="w-6 h-6 text-[var(--color-primary)]" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)] transition-colors">
                  {lesson.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)]">{lesson.description}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-[var(--color-text-muted)]">
                  <span className="px-2 py-0.5 rounded bg-[var(--color-paper)]">{lesson.difficulty}</span>
                  <span>{lesson.duration}</span>
                </div>
              </div>
              <Button
                variant={lesson.completed ? 'ghost' : 'primary'}
                size="sm"
                icon={lesson.completed ? <ChevronRight className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                className="flex-shrink-0"
              >
                {lesson.completed ? 'Review' : 'Start'}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}