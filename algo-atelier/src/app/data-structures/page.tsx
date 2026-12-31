'use client';

import { AppShell } from '@/components/layout/AppShell';
import Link from 'next/link';

export default function DataStructuresIndex() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-2">
          <nav className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            <a href="/" className="hover:text-[var(--color-primary)]">Home</a>
            <span>/</span>
            <span className="text-[var(--color-text-primary)]">Data Structures</span>
          </nav>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)]">Data Structures</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Explore all data structure topics.
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            { href: '/learn/arrays', title: 'Arrays', desc: 'Contiguous memory structures' },
            { href: '/learn/stacks', title: 'Stacks', desc: 'LIFO operations' },
            { href: '/learn/queues', title: 'Queues', desc: 'FIFO operations' },
            { href: '/learn/linked-lists', title: 'Linked Lists', desc: 'Pointer-based structures' },
            { href: '/learn/trees', title: 'Trees', desc: 'Hierarchical structures' },
            { href: '/learn/graphs', title: 'Graphs', desc: 'Network structures' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="p-5 bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl hover:border-[var(--color-accent)]/50 transition-colors"
            >
              <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">{item.title}</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </AppShell>
  );
}