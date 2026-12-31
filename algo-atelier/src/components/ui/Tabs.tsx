'use client';

import { useState, useRef, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'line' | 'enclosed' | 'soft';
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, variant = 'line', className }: TabsProps) {
  const tabsRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ width: string; transform: string }>({ width: '0px', transform: 'translateX(0)' });

  const updateIndicator = () => {
    if (!tabsRef.current || !indicatorRef.current) return;
    // Use CSS.escape to safely escape the selector (prevents XSS via selector injection)
    const escapedTabId = CSS.escape(activeTab);
    const activeButton = tabsRef.current.querySelector(`[data-tab-id="${escapedTabId}"]`) as HTMLElement;
    if (activeButton) {
      const rect = activeButton.getBoundingClientRect();
      const containerRect = tabsRef.current.getBoundingClientRect();
      setIndicatorStyle({
        width: `${rect.width}px`,
        transform: `translateX(${rect.left - containerRect.left}px)`,
      });
    }
  };

  useEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeTab, tabs]);

  const variantStyles = {
    line: `
      border-b border-[var(--color-border-default)]
      relative
    `,
    enclosed: `
      bg-[var(--color-paper-dark)]
      rounded-lg p-1
    `,
    soft: `
      bg-transparent
    `,
  };

  const tabButtonStyles = {
    line: `
      relative py-3 px-2 text-sm font-medium
      text-[var(--color-text-secondary)]
      hover:text-[var(--color-text-primary)]
      transition-colors duration-[120ms]
      disabled:opacity-50 disabled:cursor-not-allowed
    `,
    enclosed: `
      py-2 px-4 rounded-md text-sm font-medium
      text-[var(--color-text-secondary)]
      hover:text-[var(--color-text-primary)]
      transition-all duration-[120ms]
      disabled:opacity-50 disabled:cursor-not-allowed
    `,
    soft: `
      py-2 px-3 rounded-md text-sm font-medium
      text-[var(--color-text-secondary)]
      hover:text-[var(--color-text-primary)]
      hover:bg-[var(--color-paper-dark)]
      transition-all duration-[120ms]
      disabled:opacity-50 disabled:cursor-not-allowed
    `,
  };

  const activeTabStyles = {
    line: 'text-[var(--color-primary)]',
    enclosed: 'bg-[var(--color-bg-elevated)] text-[var(--color-primary)] shadow-sm',
    soft: 'bg-[var(--color-primary-bg)] text-[var(--color-primary)]',
  };

  return (
    <div className={cn('w-full', className)}>
      <div
        ref={tabsRef}
        className={cn('flex gap-1 overflow-x-auto', variantStyles[variant])}
        role="tablist"
        aria-label="Tabs"
      >
        {/* Indicator for line variant */}
        {variant === 'line' && (
          <AnimatePresence mode="wait">
            <motion.div
              ref={indicatorRef}
              key={activeTab}
              className="absolute bottom-0 h-[3px] bg-[var(--color-primary)] rounded-t-full"
              style={indicatorStyle}
              initial={false}
              animate={{ width: indicatorStyle.width, transform: indicatorStyle.transform }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </AnimatePresence>
        )}

        {tabs.map((tab) => (
          <button
            key={tab.id}
            data-tab-id={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            disabled={tab.disabled}
            onClick={() => !tab.disabled && onChange(tab.id)}
            className={cn(
              'flex items-center gap-1.5 whitespace-nowrap',
              tabButtonStyles[variant],
              activeTab === tab.id && activeTabStyles[variant]
            )}
          >
            {tab.icon && <span aria-hidden="true">{tab.icon}</span>}
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export interface TabPanelProps {
  id: string;
  activeTab: string;
  children: ReactNode;
  className?: string;
}

export function TabPanel({ id, activeTab, children, className }: TabPanelProps) {
  if (activeTab !== id) return null;

  return (
    <div
      id={`panel-${id}`}
      role="tabpanel"
      aria-labelledby={`tab-${id}`}
      className={cn('animate-in', className)}
    >
      {children}
    </div>
  );
}