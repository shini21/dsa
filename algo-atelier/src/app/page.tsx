'use client';

import { AppShell } from '@/components/layout/AppShell';
import {
  Play,
  BookOpen,
  Zap,
  Trophy,
  TrendingUp,
  Clock,
  Target,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { ProgressIndicator } from '@/components/ui/ProgressIndicator';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const learningPath = [
  {
    id: 'sorting',
    title: 'Sorting Algorithms',
    description: 'Master fundamental sorting techniques',
    icon: <Zap className="w-5 h-5" />,
    color: 'var(--color-primary)',
    bgColor: 'var(--color-primary-bg)',
    progress: 30,
    lessons: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Merge Sort', 'Quick Sort'],
    currentLesson: 'Bubble Sort',
    href: '/learn/sorting',
  },
  {
    id: 'searching',
    title: 'Searching Algorithms',
    description: 'Learn efficient search strategies',
    icon: <Target className="w-5 h-5" />,
    color: 'var(--color-secondary)',
    bgColor: 'var(--color-secondary-bg)',
    progress: 0,
    lessons: ['Linear Search', 'Binary Search'],
    currentLesson: 'Linear Search',
    href: '/learn/searching',
  },
  {
    id: 'data-structures',
    title: 'Data Structures',
    description: 'Build and manipulate core data structures',
    icon: <BookOpen className="w-5 h-5" />,
    color: 'var(--color-accent)',
    bgColor: 'var(--color-accent-bg)',
    progress: 0,
    lessons: ['Arrays', 'Stacks', 'Queues', 'Linked Lists', 'Trees', 'Graphs'],
    currentLesson: 'Arrays',
    href: '/learn/data-structures',
  },
];

const recentActivity = [
  { type: 'lesson', title: 'Bubble Sort Visualization', time: '2 hours ago', completed: true },
  { type: 'challenge', title: 'Sorting Challenge #1', time: 'Yesterday', completed: true },
  { type: 'lesson', title: 'Selection Sort Visualization', time: '3 days ago', completed: false },
];

const stats = [
  { label: 'Lessons Completed', value: '2', icon: <CheckCircle2 className="w-5 h-5" />, color: 'var(--color-primary)' },
  { label: 'Challenges Solved', value: '1', icon: <Trophy className="w-5 h-5" />, color: 'var(--color-secondary)' },
  { label: 'Time Learning', value: '45 min', icon: <Clock className="w-5 h-5" />, color: 'var(--color-accent)' },
  { label: 'Current Streak', value: '2 days', icon: <TrendingUp className="w-5 h-5" />, color: 'var(--color-primary)' },
];

export default function Dashboard() {
  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-8 animate-in">
        {/* Welcome Header */}
        <header className="space-y-2">
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)]">
            Welcome back, Learner
          </h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Continue your journey through algorithms and data structures.
          </p>
        </header>

        {/* Stats */}
        <section>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-primary)]/50 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
                    {stat.label}
                  </span>
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${stat.color}15` }}>
                    {stat.icon}
                  </div>
                </div>
                <p className="text-2xl font-bold text-[var(--color-text-primary)]">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Continue Learning */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-h3 font-display font-semibold">Continue Learning</h2>
            <Link href="/playground/bubble-sort" className="text-sm font-medium text-[var(--color-primary)] hover:underline flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {learningPath.map((path) => (
              <Link
                key={path.id}
                href={path.currentLesson === 'Bubble Sort' ? '/playground/bubble-sort' : path.href}
                className="group bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-primary)]/50 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl" style={{ backgroundColor: path.bgColor }}>
                    <span style={{ color: path.color }}>{path.icon}</span>
                  </div>
                  <StatusIndicator status={path.progress > 0 ? 'running' : 'idle'} variant="dot" size="sm" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-primary)] transition-colors">
                  {path.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] mb-4 line-clamp-2">
                  {path.description}
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-text-secondary)]">Progress</span>
                    <span className="font-medium text-[var(--color-text-primary)]">{path.progress}%</span>
                  </div>
                  <ProgressIndicator value={path.progress} size="sm" variant="primary" />
                  <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)] pt-2 border-t border-[var(--color-border-default)]">
                    <Play className="w-4 h-4" style={{ color: path.color }} />
                    <span className="font-medium">{path.currentLesson}</span>
                    <ArrowRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Learning Paths */}
        <section>
          <h2 className="text-h3 font-display font-semibold mb-4">Explore Topics</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { id: 'sorting', title: 'Sorting', description: 'Bubble, Merge, Quick, and more', lessonCount: 5, icon: <Zap className="w-6 h-6" />, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', href: '/learn/sorting' },
              { id: 'searching', title: 'Searching', description: 'Linear and Binary Search', lessonCount: 2, icon: <Target className="w-6 h-6" />, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)', href: '/learn/searching' },
              { id: 'arrays', title: 'Arrays', description: 'Fundamental array operations', lessonCount: 3, icon: <BookOpen className="w-6 h-6" />, color: 'var(--color-accent)', bg: 'var(--color-accent-bg)', href: '/learn/arrays' },
              { id: 'stacks', title: 'Stacks', description: 'LIFO data structure', lessonCount: 2, icon: <Play className="w-6 h-6" />, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', href: '/learn/stacks' },
              { id: 'queues', title: 'Queues', description: 'FIFO data structure', lessonCount: 2, icon: <BookOpen className="w-6 h-6" />, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)', href: '/learn/queues' },
              { id: 'trees', title: 'Trees', description: 'Binary trees, BST, heaps', lessonCount: 4, icon: <Zap className="w-6 h-6" />, color: 'var(--color-accent)', bg: 'var(--color-accent-bg)', href: '/learn/trees' },
            ].map((topic) => (
              <Link
                key={topic.id}
                href={topic.href}
                className="group bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-primary)]/50 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl" style={{ backgroundColor: topic.bg }}>
                    <span style={{ color: topic.color }}>{topic.icon}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-primary)] transition-colors">
                  {topic.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] mb-4 line-clamp-2">
                  {topic.description}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border-default)]">
                  <span className="text-sm text-[var(--color-text-secondary)]">{topic.lessonCount} lessons</span>
                  <Button variant="ghost" size="sm" className="h-8 px-3">
                    Start <ChevronRight className="w-3 h-3 ml-1" />
                  </Button>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-h3 font-display font-semibold">Recent Activity</h2>
            <Link href="/progress" className="text-sm font-medium text-[var(--color-primary)] hover:underline flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl overflow-hidden">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className={cn(
                  'flex items-center gap-4 p-4 border-b border-[var(--color-border-default)] last:border-0',
                  'hover:bg-[var(--color-paper-dark)] transition-colors'
                )}
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center" style={{
                  backgroundColor: activity.type === 'lesson' ? 'var(--color-primary-bg)' : 'var(--color-secondary-bg)'
                }}>
                  {activity.type === 'lesson' ? (
                    <Play className="w-5 h-5 text-[var(--color-primary)]" />
                  ) : (
                    <Trophy className="w-5 h-5 text-[var(--color-secondary)]" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[var(--color-text-primary)] truncate">{activity.title}</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">{activity.time}</p>
                </div>
                <StatusIndicator
                  status={activity.completed ? 'complete' : 'running'}
                  variant="pill"
                  size="sm"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-h3 font-display font-semibold mb-4">Quick Actions</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/playground/bubble-sort"
              className="group bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-primary)]/50 hover:shadow-md transition-all duration-200 text-center"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 bg-[var(--color-primary-bg)]">
                <Play className="w-6 h-6 text-[var(--color-primary)]" />
              </div>
              <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">Algorithm Playground</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">Visualize and experiment</p>
            </Link>
            <Link
              href="/challenges"
              className="group bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-secondary)]/50 hover:shadow-md transition-all duration-200 text-center"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 bg-[var(--color-secondary-bg)]">
                <Trophy className="w-6 h-6 text-[var(--color-secondary)]" />
              </div>
              <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">Challenges</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">Test your skills</p>
            </Link>
            <Link
              href="/progress"
              className="group bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-accent)]/50 hover:shadow-md transition-all duration-200 text-center"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 bg-[var(--color-accent-bg)]">
                <TrendingUp className="w-6 h-6 text-[var(--color-accent)]" />
              </div>
              <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">Progress</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">Track your learning</p>
            </Link>
            <Link
              href="/learn"
              className="group bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-muted)]/50 hover:shadow-md transition-all duration-200 text-center"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 bg-[var(--color-paper-dark)]">
                <BookOpen className="w-6 h-6 text-[var(--color-text-secondary)]" />
              </div>
              <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">All Topics</h3>
              <p className="text-sm text-[var(--color-text-secondary)]">Browse curriculum</p>
            </Link>
          </div>
        </section>
      </div>
    </AppShell>
  );
}