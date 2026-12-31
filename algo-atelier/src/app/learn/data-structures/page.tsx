'use client';

import { AppShell } from '@/components/layout/AppShell';
import { Play, Database, Zap, BookOpen, GitBranch, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

const dsLessons = [
  { id: 'arrays', title: 'Arrays', description: 'Contiguous memory, index-based access', difficulty: 'Beginner', duration: '10 min', icon: Zap },
  { id: 'stacks', title: 'Stacks', description: 'LIFO - Last In, First Out', difficulty: 'Beginner', duration: '8 min', icon: BookOpen },
  { id: 'queues', title: 'Queues', description: 'FIFO - First In, First Out', difficulty: 'Beginner', duration: '8 min', icon: Play },
  { id: 'linked-lists', title: 'Linked Lists', description: 'Dynamic size, pointer-based', difficulty: 'Beginner', duration: '12 min', icon: GitBranch },
  { id: 'trees', title: 'Trees', description: 'Hierarchical data with branches', difficulty: 'Intermediate', duration: '15 min', icon: Database },
  { id: 'graphs', title: 'Graphs', description: 'Nodes and edges, complex relationships', difficulty: 'Advanced', duration: '20 min', icon: Zap },
];

export default function DataStructuresPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-2">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            <a href="/" className="hover:text-[var(--color-primary)]">Home</a>
            <span>/</span>
            <a href="/learn" className="hover:text-[var(--color-primary)]">Learn</a>
            <span>/</span>
            <span className="text-[var(--color-text-primary)]">Data Structures</span>
          </nav>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)]">Data Structures</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Build and manipulate the fundamental building blocks of efficient algorithms.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {dsLessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/learn/${lesson.id}`}
              className="group bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-accent)]/50 hover:shadow-md transition-all duration-200"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[var(--color-accent-bg)] flex items-center justify-center mb-3">
                <lesson.icon className="w-6 h-6 text-[var(--color-accent)]" />
              </div>
              <h3 className="font-semibold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-accent)] transition-colors">
                {lesson.title}
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)] mb-3">{lesson.description}</p>
              <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                <span className="px-2 py-0.5 rounded bg-[var(--color-paper)]">{lesson.difficulty}</span>
                <span>{lesson.duration}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}