'use client';

import { AppShell } from '@/components/layout/AppShell';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { AlertDialog } from '@/components/ui/Dialog';
import { useState } from 'react';

export default function SettingsPage() {
  const [showResetDialog, setShowResetDialog] = useState(false);

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto space-y-8">
        <header>
          <h1 className="text-h1 font-display font-bold text-[var(--color-text-primary)]">Settings</h1>
          <p className="text-body-lg text-[var(--color-text-secondary)]">
            Manage your preferences and account settings.
          </p>
        </header>

        {/* Appearance */}
        <section className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6 space-y-6">
          <h2 className="text-h4 font-display font-semibold">Appearance</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">Theme</label>
              <Select
                placeholder="Select theme"
                options={[
                  { value: 'system', label: 'System' },
                  { value: 'light', label: 'Light' },
                  { value: 'dark', label: 'Dark' },
                ]}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">Animation Speed</label>
              <Select
                placeholder="Select speed"
                options={[
                  { value: 'normal', label: 'Normal' },
                  { value: 'slow', label: 'Slow' },
                  { value: 'fast', label: 'Fast' },
                  { value: 'none', label: 'Disabled (Reduced Motion)' },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Learning Preferences */}
        <section className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6 space-y-6">
          <h2 className="text-h4 font-display font-semibold">Learning Preferences</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">Default Playback Speed</label>
              <Select
                placeholder="Select speed"
                options={[
                  { value: '0.5', label: '0.5x' },
                  { value: '1', label: '1x (Default)' },
                  { value: '2', label: '2x' },
                  { value: '4', label: '4x' },
                ]}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">Auto-advance Lessons</label>
              <Select
                placeholder="Select option"
                options={[
                  { value: 'off', label: 'Off' },
                  { value: 'on', label: 'On' },
                ]}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">Show Step Explanations</label>
              <Select
                placeholder="Select option"
                options={[
                  { value: 'always', label: 'Always' },
                  { value: 'first-time', label: 'First Time Only' },
                  { value: 'never', label: 'Never' },
                ]}
              />
            </div>
          </div>
        </section>

        {/* Account */}
        <section className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6 space-y-6">
          <h2 className="text-h4 font-display font-semibold">Account</h2>
          <div className="space-y-4">
            <Input label="Display Name" placeholder="Learner" defaultValue="Learner" />
            <Input label="Email" type="email" placeholder="user@example.com" defaultValue="user@example.com" />
          </div>
        </section>

        {/* Data */}
        <section className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6 space-y-6">
          <h2 className="text-h4 font-display font-semibold">Data & Privacy</h2>
          <p className="text-[var(--color-text-secondary)]">
            Your progress data is stored locally in your browser. You can reset all progress below.
          </p>
          <Button variant="destructive" onClick={() => setShowResetDialog(true)}>
            Reset All Progress
          </Button>

          <AlertDialog
            open={showResetDialog}
            onClose={() => setShowResetDialog(false)}
            onConfirm={() => {
              // Reset progress logic here
              localStorage.clear();
              setShowResetDialog(false);
            }}
            title="Reset All Progress?"
            description="This will permanently delete all your completed lessons, challenge progress, and learning history. This action cannot be undone."
            confirmText="Reset"
            cancelText="Cancel"
            variant="destructive"
          />
        </section>

        {/* About */}
        <section className="bg-[var(--color-bg-elevated)] border border-[var(--color-border-default)] rounded-xl p-6">
          <h2 className="text-h4 font-display font-semibold mb-4">About</h2>
          <div className="text-[var(--color-text-secondary)] space-y-2">
            <p><strong>Algo Atelier</strong> v0.1.0</p>
            <p>An interactive DSA learning platform</p>
            <p className="pt-2 border-t border-[var(--color-border-default)]">
              Built with Next.js, React, TypeScript, Tailwind CSS, and Framer Motion
            </p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}