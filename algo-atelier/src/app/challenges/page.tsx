'use client';

import { AppShell } from '@/components/layout/AppShell';
import { Trophy, Play, Clock, Target, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function ChallengesPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-2">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            <a href="/" className="hover:text-[var(--color-primary)]">Home</a>
            <span>/</span>
            <span className="text-[var(--color-text-primary)]">Challenges</span>
          </nav>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)]">Challenges</h1>
              <p className="text-body-lg text-[var(--color-text-secondary)]">
                Test your understanding with interactive challenges.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <Trophy className="w-4 h-4" />
              <span>1 solved</span>
            </div>
          </div>
        </header>

        <div className="space-y-4">
          {[
            {
              id: 'sorting-challenge-1',
              title: 'Sorting Challenge #1',
              description: 'Predict the next swap in Bubble Sort',
              type: 'sorting',
              difficulty: 'Beginner',
              duration: '5 min',
              solved: true,
            },
            {
              id: 'binary-search-challenge-1',
              title: 'Binary Search Challenge',
              description: 'Find target with minimum comparisons',
              type: 'searching',
              difficulty: 'Beginner',
              duration: '5 min',
              solved: false,
            },
            {
              id: 'stack-challenge-1',
              title: 'Stack Operations Challenge',
              description: 'Complete push/pop sequence',
              type: 'data-structure',
              difficulty: 'Beginner',
              duration: '5 min',
              solved: false,
            },
            {
              id: 'graph-challenge-1',
              title: 'BFS Traversal Challenge',
              description: 'Choose next node to visit',
              type: 'graph',
              difficulty: 'Intermediate',
              duration: '8 min',
              solved: false,
            },
          ].map((challenge) => (
            <Link
              key={challenge.id}
              href={`/challenges/${challenge.id}`}
              className="group flex items-center gap-4 p-4 bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl hover:border-[var(--color-secondary)]/50 hover:shadow-md transition-all duration-200"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[var(--color-secondary-bg)] flex items-center justify-center">
                <Trophy className="w-6 h-6 text-[var(--color-secondary)]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-secondary)] transition-colors">
                    {challenge.title}
                  </h3>
                  {challenge.solved && (
                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-[var(--color-accent-bg)] text-[var(--color-accent)]">
                      Solved
                    </span>
                  )}
                </div>
                <p className="text-sm text-[var(--color-text-secondary)] mb-2">{challenge.description}</p>
                <div className="flex items-center gap-3 text-xs text-[var(--color-text-muted)]">
                  <span className="px-2 py-0.5 rounded bg-[var(--color-paper)] capitalize">{challenge.difficulty}</span>
                  <span>{challenge.duration}</span>
                  <span className="capitalize">{challenge.type}</span>
                </div>
              </div>
              <Button variant={challenge.solved ? 'ghost' : 'primary'} size="sm" icon={<Play className="w-4 h-4" />}>
                {challenge.solved ? 'Review' : 'Start'}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}