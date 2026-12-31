'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  Home,
  Play,
  Database,
  Trophy,
  BarChart2,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Search,
  BookOpen,
  GitBranch,
  Zap,
  Settings,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
  children?: NavItem[];
}

const navigation: NavItem[] = [
  {
    id: 'learn',
    label: 'Learning Home',
    href: '/',
    icon: <Home className="w-5 h-5" />,
  },
  {
    id: 'playground',
    label: 'Algorithm Playground',
    href: '/playground',
    icon: <Play className="w-5 h-5" />,
  },
  {
    id: 'data-structures',
    label: 'Data Structures',
    href: '/data-structures',
    icon: <Database className="w-5 h-5" />,
  },
  {
    id: 'challenges',
    label: 'Challenges',
    href: '/challenges',
    icon: <Trophy className="w-5 h-5" />,
    badge: 'New',
  },
  {
    id: 'progress',
    label: 'Progress',
    href: '/progress',
    icon: <BarChart2 className="w-5 h-5" />,
  },
];

const topicCategories = [
  { id: 'sorting', label: 'Sorting', icon: <GitBranch className="w-4 h-4" /> },
  { id: 'searching', label: 'Searching', icon: <Search className="w-4 h-4" /> },
  { id: 'arrays', label: 'Arrays', icon: <Zap className="w-4 h-4" /> },
  { id: 'stacks', label: 'Stacks', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'queues', label: 'Queues', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'linked-lists', label: 'Linked Lists', icon: <GitBranch className="w-4 h-4" /> },
  { id: 'trees', label: 'Trees', icon: <Zap className="w-4 h-4" /> },
  { id: 'graphs', label: 'Graphs', icon: <Zap className="w-4 h-4" /> },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onToggleCollapse?: () => void;
  isCollapsed?: boolean;
}

export function Sidebar({ isOpen, onClose, onToggleCollapse, isCollapsed = false }: SidebarProps) {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const getActiveItem = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  const sidebarWidth = isCollapsed ? '72px' : '280px';

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && isMobile && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] bg-[rgba(23,32,43,0.4)] backdrop-blur-sm lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence mode="wait">
        <motion.aside
          key={isCollapsed ? 'collapsed' : 'expanded'}
          initial={{ width: isCollapsed ? '72px' : '280px' }}
          animate={{ width: isCollapsed ? '72px' : '280px' }}
          exit={{ width: isCollapsed ? '72px' : '280px' }}
          transition={{ duration: 200, ease: [0.4, 0, 0.2, 1] }}
          className={cn(
            'fixed left-0 top-0 h-full z-[200] bg-[var(--color-bg-elevated)] border-r border-[var(--color-border-default)]',
            'flex flex-col overflow-hidden',
            'lg:translate-x-0',
            isMobile && !isOpen && '-translate-x-full',
            isMobile && isOpen && 'translate-x-0'
          )}
          style={{ width: sidebarWidth }}
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo / Brand */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-[var(--color-border-default)]">
            {!isCollapsed && (
              <Link href="/" className="flex items-center gap-2" aria-label="Algo Atelier Home">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
                  <Play className="w-5 h-5 text-[var(--color-bg)]" aria-hidden="true" />
                </div>
                <span className="font-display font-bold text-xl text-[var(--color-text-primary)]">
                  Algo Atelier
                </span>
              </Link>
            )}
            {isCollapsed && (
              <Link href="/" className="flex justify-center" aria-label="Algo Atelier Home">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-primary)] flex items-center justify-center">
                  <Play className="w-5 h-5 text-[var(--color-bg)]" aria-hidden="true" />
                </div>
              </Link>
            )}
            {!isMobile && onToggleCollapse && (
              <button
                onClick={onToggleCollapse}
                className="p-1.5 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
                aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {isCollapsed ? (
                  <ChevronRight className="w-5 h-5" />
                ) : (
                  <ChevronLeft className="w-5 h-5" />
                )}
              </button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-3 space-y-1" aria-label="Main navigation">
            {navigation.map((item) => {
              const isActive = getActiveItem(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-[120ms]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]',
                    isActive
                      ? 'bg-[var(--color-primary-bg)] text-[var(--color-primary)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)]',
                    isCollapsed && 'justify-center'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                  title={isCollapsed ? item.label : undefined}
                  onClick={onClose}
                >
                  <span aria-hidden="true">{item.icon}</span>
                  {!isCollapsed && (
                    <>
                      <span className="font-medium truncate">{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto px-1.5 py-0.5 text-xs font-medium rounded-full bg-[var(--color-secondary-bg)] text-[var(--color-secondary)]">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Topic Categories */}
          {!isCollapsed && (
            <div className="p-3 border-t border-[var(--color-border-default)]">
              <h3 className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                Topics
              </h3>
              <nav className="space-y-1" aria-label="Topic categories">
                {topicCategories.map((topic) => (
                  <Link
                    key={topic.id}
                    href={`/learn/${topic.id}`}
                    className={cn(
                      'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-all duration-[120ms]',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]',
                      pathname.startsWith(`/learn/${topic.id}`)
                        ? 'bg-[var(--color-primary-bg)] text-[var(--color-primary)]'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)]'
                    )}
                    aria-current={pathname.startsWith(`/learn/${topic.id}`) ? 'page' : undefined}
                    onClick={onClose}
                  >
                    <span aria-hidden="true">{topic.icon}</span>
                    <span className="truncate">{topic.label}</span>
                  </Link>
                ))}
              </nav>
            </div>
          )}

          {/* Footer */}
          <div className="p-3 border-t border-[var(--color-border-default)]">
            {!isCollapsed ? (
              <Link
                href="/settings"
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-all"
                onClick={onClose}
              >
                <Settings className="w-5 h-5" aria-hidden="true" />
                <span className="font-medium">Settings</span>
              </Link>
            ) : (
              <Link
                href="/settings"
                className="flex justify-center rounded-lg px-3 py-2.5 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-all"
                title="Settings"
                onClick={onClose}
              >
                <Settings className="w-5 h-5" aria-hidden="true" />
              </Link>
            )}
          </div>
        </motion.aside>
      </AnimatePresence>
    </>
  );
}