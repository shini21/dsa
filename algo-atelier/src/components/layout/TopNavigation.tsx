'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  Menu,
  Search,
  Sun,
  Moon,
  Bell,
  User,
  ChevronDown,
  Play,
  BookOpen,
  BarChart2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface TopNavigationProps {
  onMenuClick: () => void;
  onToggleCollapse?: () => void;
  isSidebarCollapsed?: boolean;
}

export function TopNavigation({ onMenuClick, onToggleCollapse, isSidebarCollapsed }: TopNavigationProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const userMenuButtonRef = useRef<HTMLButtonElement>(null);
  const userMenuDropdownRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuDropdownRef.current && !userMenuDropdownRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (showSearch && searchRef.current) {
      searchRef.current.focus();
    }
  }, [showSearch]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[300] h-16 bg-[var(--color-bg)]/80 backdrop-blur-md border-b border-[var(--color-border-default)]"
      style={{ left: 'var(--sidebar-width, 280px)' }}
      role="banner"
    >
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left: Menu + Search */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          {/* Mobile Menu Button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" aria-hidden="true" />
          </button>

          {/* Collapse Sidebar Button (Desktop) */}
          {onToggleCollapse && !isSidebarCollapsed && (
            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
              aria-label="Collapse sidebar"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
            </button>
          )}

          {onToggleCollapse && isSidebarCollapsed && (
            <button
              onClick={onToggleCollapse}
              className="hidden lg:flex p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
              aria-label="Expand sidebar"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
            </button>
          )}

          {/* Search */}
          <div className="relative flex-1 max-w-md hidden md:block">
            <button
              onClick={() => setShowSearch(true)}
              className={cn(
                'w-full flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-[120ms]',
                showSearch
                  ? 'border-[var(--color-primary)] bg-[var(--color-bg-elevated)] shadow-md'
                  : 'border-[var(--color-border-default)] bg-[var(--color-paper-dark)] hover:border-[var(--color-muted-light)]'
              )}
              aria-label="Search lessons"
            >
              <Search className="w-4 h-4 text-[var(--color-text-muted)] flex-shrink-0" aria-hidden="true" />
              <span className="text-sm text-[var(--color-text-muted)] truncate">
                Search algorithms, data structures...
              </span>
              <kbd className="hidden sm:inline-flex px-1.5 py-0.5 text-xs font-mono rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] text-[var(--color-text-muted)]">
                ⌘K
              </kbd>
            </button>

            <AnimatePresence>
              {showSearch && (
                <motion.div
                  key="search-open"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 150, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute top-full left-0 right-0 mt-2 z-[100]"
                >
                  <div className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-lg shadow-lg overflow-hidden">
                    <Input
                      ref={searchRef}
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onBlur={() => setTimeout(() => setShowSearch(false), 100)}
                      onKeyDown={(e) => e.key === 'Escape' && setShowSearch(false)}
                      placeholder="Search lessons, algorithms..."
                      leadingIcon={<Search className="w-4 h-4" />}
                      className="m-3"
                    />
                    <div className="px-3 pb-3 space-y-1">
                      <p className="px-3 py-2 text-xs font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
                        Recent
                      </p>
                      <Link
                        href="/playground/bubble-sort"
                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[var(--color-paper-dark)] transition-colors"
                        onClick={() => setShowSearch(false)}
                      >
                        <Play className="w-4 h-4 text-[var(--color-primary)]" />
                        <span className="text-sm text-[var(--color-text-primary)]">Bubble Sort</span>
                      </Link>
                      <Link
                        href="/learn/sorting"
                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[var(--color-paper-dark)] transition-colors"
                        onClick={() => setShowSearch(false)}
                      >
                        <BookOpen className="w-4 h-4 text-[var(--color-primary)]" />
                        <span className="text-sm text-[var(--color-text-primary)]">Sorting Algorithms</span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle (placeholder) */}
          <button
            className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
            aria-label="Toggle theme"
          >
            <Sun className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
              aria-label="Notifications"
              aria-expanded={showNotifications}
            >
              <Bell className="w-5 h-5" aria-hidden="true" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--color-error)] rounded-full" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  key="notifications"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 150 }}
                  className="absolute right-0 top-full mt-2 w-72 bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-lg shadow-lg overflow-hidden z-[100]"
                  ref={notificationsRef}
                >
                  <div className="p-3 border-b border-[var(--color-border-default)]">
                    <h3 className="font-semibold text-[var(--color-text-primary)]">Notifications</h3>
                  </div>
                  <div className="p-3 text-center text-[var(--color-text-secondary)]">
                    No new notifications
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              ref={userMenuButtonRef}
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[var(--color-paper-dark)] transition-colors"
              aria-label="User menu"
              aria-expanded={showUserMenu}
            >
              <div className="w-8 h-8 rounded-full bg-[var(--color-primary-bg)] flex items-center justify-center">
                <User className="w-5 h-5 text-[var(--color-primary)]" aria-hidden="true" />
              </div>
              <ChevronDown className="w-4 h-4 text-[var(--color-text-muted)]" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  key="user-menu"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 150 }}
                  className="absolute right-0 top-full mt-2 w-48 bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-lg shadow-lg overflow-hidden z-[100]"
                  ref={userMenuDropdownRef}
                >
                  <div className="p-3 border-b border-[var(--color-border-default)]">
                    <p className="font-medium text-[var(--color-text-primary)]">Learner</p>
                    <p className="text-sm text-[var(--color-text-secondary)]">user@example.com</p>
                  </div>
                  <nav className="py-1">
                    <Link
                      href="/progress"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
                    >
                      <BarChart2 className="w-4 h-4" />
                      Progress
                    </Link>
                    <Link
                      href="/settings"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-paper-dark)] transition-colors"
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                      </svg>
                      Settings
                    </Link>
                  </nav>
                  <div className="border-t border-[var(--color-border-default)] p-1">
                    <button className="flex items-center gap-2 w-full px-3 py-2 text-sm text-[var(--color-error)] hover:bg-[var(--color-error-bg)] rounded-lg transition-colors">
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                      </svg>
                      Sign out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}