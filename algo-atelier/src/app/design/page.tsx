'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { Tooltip } from '@/components/ui/Tooltip';
import { Dialog, AlertDialog } from '@/components/ui/Dialog';
import { ProgressIndicator, CircularProgress } from '@/components/ui/ProgressIndicator';
import { CodePanel } from '@/components/ui/CodePanel';
import { StatusIndicator, PlaybackStatus } from '@/components/ui/StatusIndicator';
import { Home, Play, Copy, Check, AlertCircle, Info, X, Sun, Moon, Bell, User, ChevronDown, Settings, Search } from 'lucide-react';

const sampleCode = `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap elements
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`;

export default function DesignPreview() {
  const [activeTab, setActiveTab] = useState('buttons');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [progressValue, setProgressValue] = useState(45);
  const [playbackPlaying, setPlaybackPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(3);
  const [speed, setSpeed] = useState(1);

  const tabs = [
    { id: 'buttons', label: 'Buttons', icon: <Home className="w-4 h-4" /> },
    { id: 'inputs', label: 'Inputs', icon: <Play className="w-4 h-4" /> },
    { id: 'tabs', label: 'Tabs', icon: <Copy className="w-4 h-4" /> },
    { id: 'feedback', label: 'Feedback', icon: <AlertCircle className="w-4 h-4" /> },
    { id: 'code', label: 'Code Panel', icon: <Info className="w-4 h-4" /> },
    { id: 'status', label: 'Status', icon: <Settings className="w-4 h-4" /> },
  ];

  const handlePlaybackPlay = () => setPlaybackPlaying(true);
  const handlePlaybackPause = () => setPlaybackPlaying(false);
  const handlePlaybackNext = () => setCurrentStep((s) => Math.min(s + 1, 10));
  const handlePlaybackPrevious = () => setCurrentStep((s) => Math.max(s - 1, 0));
  const handlePlaybackRestart = () => setCurrentStep(0);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] py-12 px-4 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Header */}
        <header className="text-center animate-in">
          <h1 className="text-display font-display font-bold text-[var(--color-text-primary)] mb-4">
            Design System Preview
          </h1>
          <p className="text-body-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Interactive showcase of Algo Atelier's reusable components, color palette, and typography.
          </p>
        </header>

        {/* Color Palette */}
        <section className="animate-in">
          <h2 className="text-h3 mb-6">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { name: 'Paper', value: 'var(--color-paper)', text: 'var(--color-ink)' },
              { name: 'Ink', value: 'var(--color-ink)', text: 'var(--color-paper)' },
              { name: 'Cobalt', value: 'var(--color-cobalt)', text: 'var(--color-paper)' },
              { name: 'Tangerine', value: 'var(--color-tangerine)', text: 'var(--color-paper)' },
              { name: 'Mint', value: 'var(--color-mint)', text: 'var(--color-ink)' },
              { name: 'Muted', value: 'var(--color-muted)', text: 'var(--color-paper)' },
            ].map((color) => (
              <div key={color.name} className="rounded-lg overflow-hidden border border-[var(--color-border-default)]">
                <div
                  className="h-24 md:h-32"
                  style={{ backgroundColor: color.value }}
                />
                <div className="p-4 bg-[var(--color-bg-elevated)]">
                  <p className="font-medium text-[var(--color-text-primary)]">{color.name}</p>
                  <p className="text-sm text-[var(--color-text-secondary)] font-mono">{color.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section className="animate-in">
          <h2 className="text-h3 mb-6">Typography Scale</h2>
          <div className="space-y-4">
            {[
              { label: 'Display', className: 'text-display font-display font-bold', text: 'Algo Atelier' },
              { label: 'H1', className: 'text-h1 font-display font-bold', text: 'Page Title' },
              { label: 'H2', className: 'text-h2 font-display font-semibold', text: 'Section Heading' },
              { label: 'H3', className: 'text-h3 font-display font-semibold', text: 'Subsection Heading' },
              { label: 'H4', className: 'text-h4 font-display font-semibold', text: 'Card Title' },
              { label: 'Body Large', className: 'text-body-lg', text: 'Lead paragraph text for introductions and summaries.' },
              { label: 'Body', className: 'text-body', text: 'Standard body text for most content throughout the interface.' },
              { label: 'Body Small', className: 'text-body-sm', text: 'Secondary UI text, descriptions, and helper content.' },
              { label: 'Caption', className: 'text-caption font-medium tracking-wide', text: 'Labels, badges, and metadata' },
              { label: 'Code', className: 'text-code font-mono', text: 'const algorithm = "bubbleSort";' },
            ].map((item) => (
              <div key={item.label} className="flex items-baseline gap-4 p-4 bg-[var(--color-bg-elevated)] rounded-lg border border-[var(--color-border-default)]">
                <span className="w-32 text-sm font-medium text-[var(--color-text-secondary)]">{item.label}</span>
                <span className={cn(item.className, 'text-[var(--color-text-primary)] flex-1')}>{item.text}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Components */}
        <section className="animate-in">
          <h2 className="text-h3 mb-6">Components</h2>

          {/* Component Tabs */}
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} variant="line" />

          {/* Buttons Tab */}
          <TabPanel id="buttons" activeTab={activeTab} className="mt-8 space-y-8">
            <div>
              <h3 className="text-h4 mb-4">Button Variants</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
            </div>

            <div>
              <h3 className="text-h4 mb-4">Button Sizes</h3>
              <div className="flex items-center gap-4">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>

            <div>
              <h3 className="text-h4 mb-4">Button States</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button>Default</Button>
                <Button disabled>Disabled</Button>
                <Button loading>Loading</Button>
                <Button icon={<Play className="w-4 h-4" />}>With Icon</Button>
                <Button icon={<Copy className="w-4 h-4" />} iconPosition="right">Icon Right</Button>
                <Button fullWidth className="w-48">Full Width</Button>
              </div>
            </div>

            <div>
              <h3 className="text-h4 mb-4">Icon Buttons</h3>
              <div className="flex items-center gap-3">
                <IconButton aria-label="Home" size="sm"><Home className="w-4 h-4" /></IconButton>
                <IconButton aria-label="Home" size="md"><Home className="w-5 h-5" /></IconButton>
                <IconButton aria-label="Home" size="lg"><Home className="w-6 h-6" /></IconButton>
                <IconButton aria-label="Settings" variant="subtle" size="md"><Settings className="w-5 h-5" /></IconButton>
                <Tooltip content="This is a tooltip" position="top">
                  <IconButton aria-label="Info" variant="subtle" size="md"><Info className="w-5 h-5" /></IconButton>
                </Tooltip>
              </div>
            </div>
          </TabPanel>

          {/* Inputs Tab */}
          <TabPanel id="inputs" activeTab={activeTab} className="mt-8 space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
              <Input label="Text Input" placeholder="Enter text..." helperText="Helper text goes here" />
              <Input label="With Error" placeholder="Enter text..." error="This field is required" />
              <Input label="Disabled" placeholder="Disabled input" disabled />
              <Input label="With Leading Icon" placeholder="Search..." leadingIcon={<Search className="w-4 h-4" />} />
              <Input label="With Trailing Icon" placeholder="Enter amount" trailingIcon={<span>$</span>} />
              <Input label="Required Field" placeholder="Required" required />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Select
                label="Select Option"
                placeholder="Choose an option"
                options={[
                  { value: 'bubble', label: 'Bubble Sort' },
                  { value: 'selection', label: 'Selection Sort' },
                  { value: 'insertion', label: 'Insertion Sort' },
                  { value: 'merge', label: 'Merge Sort' },
                  { value: 'quick', label: 'Quick Sort' },
                ]}
              />
              <Select
                label="With Error"
                placeholder="Choose..."
                error="Please select an option"
                options={[
                  { value: '1', label: 'Option 1' },
                  { value: '2', label: 'Option 2' },
                ]}
              />
              <Select
                label="Disabled"
                placeholder="Disabled"
                disabled
                options={[{ value: '1', label: 'Option 1' }]}
              />
            </div>
          </TabPanel>

          {/* Tabs Tab */}
          <TabPanel id="tabs" activeTab={activeTab} className="mt-8 space-y-8">
            <div>
              <h3 className="text-h4 mb-4">Line Variant (Default)</h3>
              <Tabs
                tabs={[
                  { id: 'tab1', label: 'Overview' },
                  { id: 'tab2', label: 'Visualization' },
                  { id: 'tab3', label: 'Pseudocode' },
                  { id: 'tab4', label: 'Complexity', disabled: true },
                ]}
                activeTab={activeTab}
                onChange={setActiveTab}
                variant="line"
              />
            </div>

            <div>
              <h3 className="text-h4 mb-4">Enclosed Variant</h3>
              <Tabs
                tabs={[
                  { id: 'enc1', label: 'Sorting' },
                  { id: 'enc2', label: 'Searching' },
                  { id: 'enc3', label: 'Data Structures' },
                ]}
                activeTab={activeTab}
                onChange={setActiveTab}
                variant="enclosed"
              />
            </div>

            <div>
              <h3 className="text-h4 mb-4">Soft Variant</h3>
              <Tabs
                tabs={[
                  { id: 'soft1', label: 'Beginner' },
                  { id: 'soft2', label: 'Intermediate' },
                  { id: 'soft3', label: 'Advanced' },
                ]}
                activeTab={activeTab}
                onChange={setActiveTab}
                variant="soft"
              />
            </div>
          </TabPanel>

          {/* Feedback Tab */}
          <TabPanel id="feedback" activeTab={activeTab} className="mt-8 space-y-8">
            <div>
              <h3 className="text-h4 mb-4">Tooltips</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Tooltip content="Tooltip on top" position="top">
                  <Button variant="outline">Top</Button>
                </Tooltip>
                <Tooltip content="Tooltip on bottom" position="bottom">
                  <Button variant="outline">Bottom</Button>
                </Tooltip>
                <Tooltip content="Tooltip on left" position="left">
                  <Button variant="outline">Left</Button>
                </Tooltip>
                <Tooltip content="Tooltip on right" position="right">
                  <Button variant="outline">Right</Button>
                </Tooltip>
              </div>
            </div>

            <div>
              <h3 className="text-h4 mb-4">Dialogs</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button onClick={() => setDialogOpen(true)}>Open Dialog</Button>
                <Button variant="outline" onClick={() => setAlertOpen(true)}>Alert Dialog</Button>
              </div>

              <Dialog
                open={dialogOpen}
                onClose={() => setDialogOpen(false)}
                title="Dialog Title"
                description="This is a description of the dialog. You can put any content here."
                size="md"
              >
                <p className="text-[var(--color-text-secondary)] mb-6">
                  Dialogs are used for focused tasks that require user attention.
                  They appear above the main content and block interaction with the rest of the page.
                </p>
                <div className="flex justify-end gap-3">
                  <Button variant="ghost" onClick={() => setDialogOpen(false)}>Cancel</Button>
                  <Button onClick={() => setDialogOpen(false)}>Confirm</Button>
                </div>
              </Dialog>

              <AlertDialog
                open={alertOpen}
                onClose={() => setAlertOpen(false)}
                onConfirm={() => console.log('Confirmed')}
                title="Delete Lesson?"
                description="This action cannot be undone. All progress for this lesson will be permanently removed."
                confirmText="Delete"
                cancelText="Cancel"
                variant="destructive"
              />
            </div>

            <div>
              <h3 className="text-h4 mb-4">Progress Indicators</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Linear Progress (45%)</span>
                    <span className="text-sm text-[var(--color-text-secondary)]">45%</span>
                  </div>
                  <ProgressIndicator value={progressValue} size="md" variant="primary" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Linear Progress - Accent (75%)</span>
                    <span className="text-sm text-[var(--color-text-secondary)]">75%</span>
                  </div>
                  <ProgressIndicator value={75} size="md" variant="accent" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Indeterminate</span>
                  </div>
                  <ProgressIndicator size="md" variant="primary" />
                </div>
                <div className="flex items-center gap-6">
                  <CircularProgress value={65} size={64} variant="primary" aria-label="65% complete" />
                  <CircularProgress value={undefined} size={64} variant="accent" aria-label="Loading" />
                </div>
              </div>
            </div>
          </TabPanel>

          {/* Code Panel Tab */}
          <TabPanel id="code" activeTab={activeTab} className="mt-8 space-y-8">
            <div>
              <h3 className="text-h4 mb-4">Code Panel with Line Numbers</h3>
              <CodePanel code={sampleCode} language="javascript" lineNumbers={true} highlightLine={5} />
            </div>

            <div>
              <h3 className="text-h4 mb-4">Code Panel without Line Numbers</h3>
              <CodePanel code={sampleCode} language="javascript" lineNumbers={false} showCopyButton={true} />
            </div>

            <div>
              <h3 className="text-h4 mb-4">Different Languages</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <CodePanel code="def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n - 1):\n        for j in range(n - i - 1):\n            if arr[j] > arr[j + 1]:\n                arr[j], arr[j + 1] = arr[j + 1], arr[j]\n    return arr" language="python" />
                <CodePanel code="public static void bubbleSort(int[] arr) {\n    int n = arr.length;\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - i - 1; j++) {\n            if (arr[j] > arr[j + 1]) {\n                int temp = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = temp;\n            }\n        }\n    }\n}" language="java" />
              </div>
            </div>
          </TabPanel>

          {/* Status Tab */}
          <TabPanel id="status" activeTab={activeTab} className="mt-8 space-y-8">
            <div>
              <h3 className="text-h4 mb-4">Status Indicators</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-6 flex-wrap">
                  <StatusIndicator status="idle" variant="dot" label="Idle" />
                  <StatusIndicator status="running" variant="dot" label="Running" />
                  <StatusIndicator status="paused" variant="dot" label="Paused" />
                  <StatusIndicator status="complete" variant="dot" label="Complete" />
                  <StatusIndicator status="error" variant="dot" label="Error" />
                </div>
                <div className="flex items-center gap-6 flex-wrap">
                  <StatusIndicator status="idle" variant="pill" />
                  <StatusIndicator status="running" variant="pill" />
                  <StatusIndicator status="paused" variant="pill" />
                  <StatusIndicator status="complete" variant="pill" />
                  <StatusIndicator status="error" variant="pill" />
                </div>
                <div className="flex items-center gap-6 flex-wrap">
                  <StatusIndicator status="idle" variant="badge" />
                  <StatusIndicator status="running" variant="badge" />
                  <StatusIndicator status="paused" variant="badge" />
                  <StatusIndicator status="complete" variant="badge" />
                  <StatusIndicator status="error" variant="badge" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-h4 mb-4">Playback Controls</h3>
              <PlaybackStatus
                isPlaying={playbackPlaying}
                currentStep={currentStep}
                totalSteps={10}
                onPlay={handlePlaybackPlay}
                onPause={handlePlaybackPause}
                onNext={handlePlaybackNext}
                onPrevious={handlePlaybackPrevious}
                onRestart={handlePlaybackRestart}
                speed={speed}
                onSpeedChange={setSpeed}
              />
            </div>
          </TabPanel>
        </section>

        {/* Spacing Scale */}
        <section className="animate-in">
          <h2 className="text-h3 mb-6">Spacing Scale</h2>
          <div className="space-y-3">
            {[
              { token: 'space-1', value: '4px' },
              { token: 'space-2', value: '8px' },
              { token: 'space-3', value: '12px' },
              { token: 'space-4', value: '16px' },
              { token: 'space-5', value: '20px' },
              { token: 'space-6', value: '24px' },
              { token: 'space-8', value: '32px' },
              { token: 'space-10', value: '40px' },
              { token: 'space-12', value: '48px' },
              { token: 'space-16', value: '64px' },
            ].map((item) => (
              <div key={item.token} className="flex items-center gap-4">
                <span className="w-24 text-sm font-mono text-[var(--color-text-secondary)]">{item.token}</span>
                <div className="flex-1 h-2 bg-[var(--color-paper-dark)] rounded relative overflow-hidden">
                  <div className="h-full bg-[var(--color-primary)]" style={{ width: item.value }} />
                </div>
                <span className="w-16 text-sm font-mono text-[var(--color-text-secondary)]">{item.value}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Border Radius */}
        <section className="animate-in">
          <h2 className="text-h3 mb-6">Border Radius</h2>
          <div className="flex flex-wrap items-end gap-6">
            {[
              { token: 'radius-none', value: '0' },
              { token: 'radius-sm', value: '4px' },
              { token: 'radius-md', value: '8px' },
              { token: 'radius-lg', value: '12px' },
              { token: 'radius-xl', value: '16px' },
              { token: 'radius-full', value: '9999px' },
            ].map((item) => (
              <div key={item.token} className="flex flex-col items-center gap-2">
                <div
                  className="w-20 h-20 bg-[var(--color-primary)] flex items-center justify-center text-[var(--color-paper)] font-medium"
                  style={{ borderRadius: item.value }}
                />
                <span className="text-sm font-mono text-[var(--color-text-secondary)]">{item.token}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Shadows */}
        <section className="animate-in">
          <h2 className="text-h3 mb-6">Shadows</h2>
          <div className="flex flex-wrap gap-8">
            {[
              { token: 'shadow-xs', label: 'XS' },
              { token: 'shadow-sm', label: 'SM' },
              { token: 'shadow-md', label: 'MD' },
              { token: 'shadow-lg', label: 'LG' },
              { token: 'shadow-xl', label: 'XL' },
            ].map((item) => (
              <div key={item.token} className="flex flex-col items-center gap-2">
                <div
                  className="w-32 h-32 bg-[var(--color-bg-elevated)] rounded-lg flex items-center justify-center text-[var(--color-text-secondary)]"
                  style={{ boxShadow: `var(--${item.token})` }}
                >
                  {item.label}
                </div>
                <span className="text-sm font-mono text-[var(--color-text-secondary)]">{item.token}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}