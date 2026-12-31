'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopNavigation } from '@/components/layout/TopNavigation';
import { ReactNode } from 'react';

export function AppShell({ children }: { children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMenuClick = () => setIsSidebarOpen(true);
  const handleSidebarClose = () => setIsSidebarOpen(false);
  const handleToggleCollapse = () => setIsSidebarCollapsed(!isSidebarCollapsed);

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={handleSidebarClose}
        onToggleCollapse={handleToggleCollapse}
        isCollapsed={isSidebarCollapsed}
      />

      <TopNavigation
        onMenuClick={handleMenuClick}
        onToggleCollapse={handleToggleCollapse}
        isSidebarCollapsed={isSidebarCollapsed}
      />

      <main
        className={cn(
          'flex-1 pt-16 transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]',
          isSidebarCollapsed ? 'lg:ml-[72px]' : 'lg:ml-[280px]'
        )}
        style={{ minHeight: 'calc(100vh - 4rem)' }}
      >
        <div className="p-4 lg:p-6 lg:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 300, ease: [0.2, 0, 0, 1] }}
          >
            {children}
          </motion.div>
        </div>
      </main>

      {/* CSS Variable for sidebar width */}
      <style jsx global>{`
        :root {
          --sidebar-width: 280px;
        }
      `}</style>
    </div>
  );
}