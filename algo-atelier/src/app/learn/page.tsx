'use client';

import { AppShell } from '@/components/layout/AppShell';
import Link from 'next/link';
import { Zap, Target, Database, BookOpen, GitBranch, Play } from 'lucide-react';

const categories = [
  { href: '/learn/sorting', title: 'Sorting', desc: 'Arrange elements in order', lessons: 5, icon: Zap, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)' },
  { href: '/learn/searching', title: 'Searching', desc: 'Find elements efficiently', lessons: 2, icon: Target, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)' },
  { href: '/learn/data-structures', title: 'Data Structures', desc: 'Organize and store data', lessons: 6, icon: Database, color: 'var(--color-accent)', bg: 'var(--color-accent-bg)' },
];

export default function LearnIndex() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        <header>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)]">Learn</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Explore our curriculum of algorithms and data structures.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className="group bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-primary)]/50 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 rounded-xl" style={{ backgroundColor: cat.bg }}>
                  <cat.icon className="w-6 h-6" style={{ color: cat.color }} />
                </div>
                <Play className="w-5 h-5 text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-primary)] transition-colors">
                {cat.title}
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)] mb-3">{cat.desc}</p>
              <span className="text-xs text-[var(--color-text-muted)]">{cat.lessons} lessons</span>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}