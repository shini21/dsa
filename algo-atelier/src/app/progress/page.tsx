'use client';

import { AppShell } from '@/components/layout/AppShell';
import { CheckCircle2, Clock, Trophy, Target, TrendingUp, BookOpen, Zap, Play } from 'lucide-react';
import { ProgressIndicator } from '@/components/ui/ProgressIndicator';
import Link from 'next/link';

const topicProgress = [
  { id: 'sorting', title: 'Sorting', icon: Zap, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', progress: 20, total: 5, completed: 1 },
  { id: 'searching', title: 'Searching', icon: Target, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)', progress: 0, total: 2, completed: 0 },
  { id: 'arrays', title: 'Arrays', icon: Zap, color: 'var(--color-accent)', bg: 'var(--color-accent-bg)', progress: 0, total: 3, completed: 0 },
  { id: 'stacks', title: 'Stacks', icon: BookOpen, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', progress: 0, total: 2, completed: 0 },
  { id: 'queues', title: 'Queues', icon: BookOpen, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)', progress: 0, total: 2, completed: 0 },
  { id: 'linked-lists', title: 'Linked Lists', icon: Zap, color: 'var(--color-primary)', bg: 'var(--color-primary-bg)', progress: 0, total: 2, completed: 0 },
  { id: 'trees', title: 'Trees', icon: BookOpen, color: 'var(--color-accent)', bg: 'var(--color-accent-bg)', progress: 0, total: 3, completed: 0 },
  { id: 'graphs', title: 'Graphs', icon: Zap, color: 'var(--color-secondary)', bg: 'var(--color-secondary-bg)', progress: 0, total: 3, completed: 0 },
];

const recentLessons = [
  { title: 'Bubble Sort Visualization', topic: 'Sorting', date: 'Dec 31, 2024', completed: true },
];

const challengesSolved = [
  { title: 'Sorting Challenge #1', topic: 'Sorting', date: 'Dec 30, 2024' },
];

export default function ProgressPage() {
  const totalLessons = topicProgress.reduce((sum, t) => sum + t.total, 0);
  const completedLessons = topicProgress.reduce((sum, t) => sum + t.completed, 0);
  const overallProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-8">
        <header>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)]">Progress</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Track your learning journey across all topics.
          </p>
        </header>

        {/* Overall Stats */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide">Overall Progress</span>
              <div className="p-2 rounded-lg bg-[var(--color-primary-bg)]">
                <TrendingUp className="w-5 h-5 text-[var(--color-primary)]" />
              </div>
            </div>
            <ProgressIndicator value={overallProgress} size="lg" variant="primary" className="mb-2" />
            <p className="text-2xl font-bold text-[var(--color-text-primary)]">{overallProgress}%</p>
          </div>
          <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide">Lessons Completed</span>
              <div className="p-2 rounded-lg bg-[var(--color-accent-bg)]">
                <CheckCircle2 className="w-5 h-5 text-[var(--color-accent)]" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[var(--color-text-primary)]">{completedLessons} / {totalLessons}</p>
          </div>
          <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide">Challenges Solved</span>
              <div className="p-2 rounded-lg bg-[var(--color-secondary-bg)]">
                <Trophy className="w-5 h-5 text-[var(--color-secondary)]" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[var(--color-text-primary)]">{challengesSolved.length}</p>
          </div>
          <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide">Time Learning</span>
              <div className="p-2 rounded-lg bg-[var(--color-primary-bg)]">
                <Clock className="w-5 h-5 text-[var(--color-primary)]" />
              </div>
            </div>
            <p className="text-2xl font-bold text-[var(--color-text-primary)]">45 min</p>
          </div>
        </section>

        {/* Topic Progress */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-h3 font-display font-semibold">Topic Progress</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {topicProgress.map((topic) => (
              <Link
                key={topic.id}
                href={`/learn/${topic.id}`}
                className="group bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-primary)]/50 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: topic.bg }}>
                    <topic.icon className="w-5 h-5" style={{ color: topic.color }} />
                  </div>
                  <span className="text-sm font-medium" style={{ color: topic.color }}>
                    {topic.progress}%
                  </span>
                </div>
                <h3 className="font-semibold text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-primary)] transition-colors">
                  {topic.title}
                </h3>
                <ProgressIndicator value={topic.progress} size="sm" variant="primary" className="mb-2" />
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {topic.completed} of {topic.total} lessons completed
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Lessons */}
        <section>
          <h2 className="text-h3 font-display font-semibold mb-4">Recent Lessons</h2>
          <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl overflow-hidden">
            {recentLessons.length > 0 ? (
              recentLessons.map((lesson, index) => (
                <Link
                  key={index}
                  href="/playground/bubble-sort"
                  className="flex items-center gap-4 p-4 border-b border-[var(--color-border-default)] last:border-0 hover:bg-[var(--color-paper-dark)] transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[var(--color-primary-bg)] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-primary)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[var(--color-text-primary)] truncate">{lesson.title}</p>
                    <p className="text-sm text-[var(--color-text-secondary)]">{lesson.topic} • {lesson.date}</p>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-accent)]" />
                </Link>
              ))
            ) : (
              <div className="p-8 text-center text-[var(--color-text-secondary)]">
                No lessons completed yet. Start learning to see your progress here!
              </div>
            )}
          </div>
        </section>

        {/* Challenges Solved */}
        <section>
          <h2 className="text-h3 font-display font-semibold mb-4">Challenges Solved</h2>
          <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl overflow-hidden">
            {challengesSolved.length > 0 ? (
              challengesSolved.map((challenge, index) => (
                <Link
                  key={index}
                  href="/challenges"
                  className="flex items-center gap-4 p-4 border-b border-[var(--color-border-default)] last:border-0 hover:bg-[var(--color-paper-dark)] transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[var(--color-secondary-bg)] flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-[var(--color-secondary)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[var(--color-text-primary)] truncate">{challenge.title}</p>
                    <p className="text-sm text-[var(--color-text-secondary)]">{challenge.topic} • {challenge.date}</p>
                  </div>
                </Link>
              ))
            ) : (
              <div className="p-8 text-center text-[var(--color-text-secondary)]">
                No challenges solved yet. Visit the Challenges page to test your skills!
              </div>
            )}
          </div>
        </section>

        {/* Continue Learning */}
        <section>
          <h2 className="text-h3 font-display font-semibold mb-4">Continue Learning</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Link
              href="/playground/bubble-sort"
              className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-primary)]/50 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-primary-bg)] flex items-center justify-center">
                  <Play className="w-5 h-5 text-[var(--color-primary)]" />
                </div>
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">Bubble Sort</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">Sorting • 30% complete</p>
                </div>
              </div>
              <ProgressIndicator value={30} size="sm" variant="primary" />
            </Link>
            <Link
              href="/learn/searching"
              className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-secondary)]/50 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-secondary-bg)] flex items-center justify-center">
                  <Target className="w-5 h-5 text-[var(--color-secondary)]" />
                </div>
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">Linear Search</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">Searching • Not started</p>
                </div>
              </div>
              <ProgressIndicator value={0} size="sm" variant="secondary" />
            </Link>
            <Link
              href="/learn/arrays"
              className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-5 hover:border-[var(--color-accent)]/50 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-accent-bg)] flex items-center justify-center">
                  <Zap className="w-5 h-5 text-[var(--color-accent)]" />
                </div>
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">Array Basics</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">Data Structures • Not started</p>
                </div>
              </div>
              <ProgressIndicator value={0} size="sm" variant="accent" />
            </Link>
          </div>
        </section>
      </div>
    </AppShell>
  );
}