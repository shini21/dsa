'use client';

import { AppShell } from '@/components/layout/AppShell';
import { Play, Zap, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function GraphsPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-2">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            <a href="/" className="hover:text-[var(--color-primary)]">Home</a>
            <span>/</span>
            <a href="/learn" className="hover:text-[var(--color-primary)]">Learn</a>
            <span>/</span>
            <a href="/learn/data-structures" className="hover:text-[var(--color-primary)]">Data Structures</a>
            <span>/</span>
            <span className="text-[var(--color-text-primary)]">Graphs</span>
          </nav>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)]">Graphs</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Learn graph representations and traversal algorithms.
          </p>
        </header>

        <div className="space-y-4">
          {[
            { id: 'graph-basics', title: 'Graph Basics', description: 'Vertices, edges, adjacency list/matrix', difficulty: 'Beginner', duration: '12 min' },
            { id: 'bfs', title: 'Breadth-First Search', description: 'Level-order graph traversal', difficulty: 'Intermediate', duration: '15 min' },
            { id: 'dfs', title: 'Depth-First Search', description: 'Recursive and iterative DFS', difficulty: 'Intermediate', duration: '15 min' },
          ].map((lesson) => (
            <Link
              key={lesson.id}
              href={`/playground/${lesson.id}`}
              className="group flex items-center gap-4 p-4 bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl hover:border-[var(--color-secondary)]/50 hover:shadow-md transition-all duration-200"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[var(--color-secondary-bg)] flex items-center justify-center">
                <Zap className="w-6 h-6 text-[var(--color-secondary)]" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary)] transition-colors">
                  {lesson.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)]">{lesson.description}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-[var(--color-text-muted)]">
                  <span className="px-2 py-0.5 rounded bg-[var(--color-paper)]">{lesson.difficulty}</span>
                  <span>{lesson.duration}</span>
                </div>
              </div>
              <Button variant="primary" size="sm" icon={<Play className="w-4 h-4" />}>
                Start
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}