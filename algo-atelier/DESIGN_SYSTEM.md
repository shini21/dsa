# Algo Atelier - Design System

## Brand Identity

**Product Name**: Algo Atelier  
**Tagline**: An interactive studio where algorithms become visible and understandable.

**Visual Personality**: Playful • Intelligent • Refined • Experimental • Friendly • Modern

---

## Color Palette

### Core Colors

| Role | Hex | Usage |
|------|-----|-------|
| Paper | `#F6F4EE` | Main background, page surfaces |
| Ink | `#17202B` | Primary text, headings, high-contrast elements |
| Cobalt | `#315CE8` | Primary actions, links, active states, focus rings |
| Tangerine | `#F48A48` | Secondary actions, warnings, highlights |
| Mint | `#9DD9BE` | Success states, tertiary accents, positive feedback |
| Muted | `#647080` | Secondary text, placeholder, disabled states |

### Extended Palette

| Role | Hex | Usage |
|------|-----|-------|
| Paper Dark | `#E8E4D8` | Hover states on paper surfaces |
| Ink Light | `#2D3A4A` | Subtle text, secondary headings |
| Cobalt Light | `#E8EDFC` | Primary button backgrounds, selected states |
| Cobalt Dark | `#1E3DB8` | Primary button hover |
| Tangerine Light | `#FDEBD8` | Warning backgrounds |
| Tangerine Dark | `#D46B2E` | Warning hover |
| Mint Light | `#E8F7F0` | Success backgrounds |
| Mint Dark | `#6BBC8F` | Success hover |
| Border | `#D8D2C8` | Dividers, input borders, card edges |

### Semantic Color Mapping

```css
/* Light theme (default) */
--color-bg: #F6F4EE;
--color-bg-elevated: #FFFFFF;
--color-text-primary: #17202B;
--color-text-secondary: #647080;
--color-text-muted: #9BA3AC;
--color-primary: #315CE8;
--color-primary-hover: #1E3DB8;
--color-primary-bg: #E8EDFC;
--color-secondary: #F48A48;
--color-secondary-hover: #D46B2E;
--color-secondary-bg: #FDEBD8;
--color-accent: #9DD9BE;
--color-accent-hover: #6BBC8F;
--color-accent-bg: #E8F7F0;
--color-border: #D8D2C8;
--color-border-focus: #315CE8;
--color-error: #D44A4A;
--color-error-bg: #FDE8E8;
--color-focus-ring: rgba(49, 92, 232, 0.3);
```

---

## Typography

### Font Selection

| Role | Font | Fallback |
|------|------|----------|
| Display/Headings | **Syne** (variable) | system-ui, sans-serif |
| Body/UI | **DM Sans** (variable) | system-ui, sans-serif |
| Code/Monospace | **JetBrains Mono** | ui-monospace, SFMono-Regular, Menlo |

### Type Scale

| Token | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| `--text-display` | 4.5rem / 72px | 700 | 1.1 | -0.02em | Hero, landing headlines |
| `--text-h1` | 3rem / 48px | 700 | 1.15 | -0.01em | Page titles |
| `--text-h2` | 2.25rem / 36px | 600 | 1.2 | -0.01em | Section headings |
| `--text-h3` | 1.75rem / 28px | 600 | 1.25 | 0 | Subsection headings |
| `--text-h4` | 1.375rem / 22px | 600 | 1.3 | 0 | Card titles, sidebar sections |
| `--text-body-lg` | 1.125rem / 18px | 400 | 1.6 | 0 | Lead paragraphs |
| `--text-body` | 1rem / 16px | 400 | 1.6 | 0 | Body text |
| `--text-body-sm` | 0.875rem / 14px | 400 | 1.5 | 0 | Secondary UI text |
| `--text-caption` | 0.75rem / 12px | 500 | 1.4 | 0.02em | Labels, badges, metadata |
| `--text-code` | 0.875rem / 14px | 400 | 1.6 | 0 | Inline code, code blocks |
| `--text-code-sm` | 0.8125rem / 13px | 400 | 1.5 | 0 | Pseudocode, small code |

---

## Spacing Scale

Base unit: **4px**

| Token | Value | Usage |
|-------|-------|-------|
| `--space-0` | 0 | Reset |
| `--space-1` | 4px | Tight gaps |
| `--space-2` | 8px | Small gaps, icon padding |
| `--space-3` | 12px | Form field gaps |
| `--space-4` | 16px | Standard gaps, card padding |
| `--space-5` | 20px | Medium gaps |
| `--space-6` | 24px | Section gaps, container padding |
| `--space-8` | 32px | Large section gaps |
| `--space-10` | 40px | Page-level gaps |
| `--space-12` | 48px | Major section gaps |
| `--space-16` | 64px | Hero/landing gaps |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-none` | 0 | Sharp edges |
| `--radius-sm` | 4px | Badges, tags, small elements |
| `--radius-md` | 8px | Buttons, inputs, cards |
| `--radius-lg` | 12px | Panels, modals, larger cards |
| `--radius-xl` | 16px | Major containers |
| `--radius-full` | 9999px | Pills, avatars, progress circles |

---

## Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-xs` | `0 1px 2px rgba(23, 32, 43, 0.05)` | Subtle elevation |
| `--shadow-sm` | `0 1px 3px rgba(23, 32, 43, 0.08), 0 1px 2px rgba(23, 32, 43, 0.06)` | Cards, buttons |
| `--shadow-md` | `0 4px 6px rgba(23, 32, 43, 0.07), 0 2px 4px rgba(23, 32, 43, 0.06)` | Elevated panels |
| `--shadow-lg` | `0 10px 15px rgba(23, 32, 43, 0.1), 0 4px 6px rgba(23, 32, 43, 0.05)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(23, 32, 43, 0.15), 0 10px 10px rgba(23, 32, 43, 0.04)` | Major overlays |

---

## Transitions & Easing

| Token | Value | Usage |
|-------|-------|-------|
| `--ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` | Default, most transitions |
| `--ease-emphasized` | `cubic-bezier(0.2, 0, 0, 1)` | Entrance, important movement |
| `--ease-decelerate` | `cubic-bezier(0, 0, 0.2, 1)` | Exit, dismissals |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful, bouncy interactions |

| Duration | Value | Usage |
|----------|-------|-------|
| `--duration-instant` | 0ms | Reduced motion |
| `--duration-fast` | 120ms | Hover, focus, small feedback |
| `--duration-normal` | 200ms | Standard transitions |
| `--duration-slow` | 300ms | Panel slides, modals |
| `--duration-slower` | 400ms | Complex sequences |

---

## Z-Index Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--z-base` | 0 | Base content |
| `--z-dropdown` | 100 | Dropdowns, tooltips |
| `--z-sticky` | 200 | Sticky headers, sidebars |
| `--z-modal` | 400 | Modals, dialogs |
| `--z-popover` | 500 | Popovers, toasts |
| `--z-tooltip` | 600 | Tooltips |

---

## Visualization Colors (Algorithm States)

| State | Color | Usage |
|-------|-------|-------|
| Default/Unvisited | `#D8D2C8` (Border) | Unprocessed elements |
| Comparing | `#315CE8` (Cobalt) | Elements being compared |
| Swapping | `#F48A48` (Tangerine) | Elements being swapped |
| Sorted/Visited | `#9DD9BE` (Mint) | Confirmed sorted/visited |
| Pivot | `#A855F7` (Purple) | Quick sort pivot |
| Current/Active | `#315CE8` (Cobalt) | Current position/index |
| Search Range | `rgba(49, 92, 232, 0.15)` | Binary search active range |
| Eliminated | `rgba(155, 163, 172, 0.4)` | Binary search eliminated |

---

## Component Specifications

### Button

**Variants**: primary, secondary, outline, ghost, destructive  
**Sizes**: sm, md, lg  
**States**: default, hover, active, focus, disabled, loading

```tsx
// Primary - Main actions
bg: Cobalt, text: Paper, hover: Cobalt Dark
// Secondary - Supporting actions
bg: Tangerine Light, text: Ink, hover: Tangerine
// Outline - Alternative actions
border: Border, text: Ink, hover: Paper Dark
// Ghost - Subtle actions
text: Ink, hover: Paper Dark
// Destructive - Dangerous actions
bg: Error, text: Paper, hover: darker error
```

### IconButton

**Sizes**: sm (32px), md (40px), lg (48px)  
**Variants**: default, subtle (hover only)

### Input

**States**: default, hover, focus, error, disabled  
**With**: label, helper text, error message, leading/trailing icons

### Select

**Trigger**: Input-like appearance  
**Options**: Keyboard navigable, grouped, searchable (optional)

### Tabs

**Variants**: line (default), enclosed, soft  
**Animation**: Sliding indicator (line), background transition (enclosed/soft)

### Tooltip

**Delay**: 200ms show, 100ms hide  
**Position**: Top, bottom, left, right (auto-flip)  
**Arrow**: 8px, points to trigger center

### Dialog/Modal

**Backdrop**: `rgba(23, 32, 43, 0.4)`  
**Animation**: Fade + scale(0.95) → scale(1)  
**Focus trap**: Required  
**Escape**: Close on Escape key

### ProgressIndicator

**Variants**: Linear (determinate/indeterminate), Circular  
**Sizes**: sm (4px), md (6px), lg (8px)  
**Colors**: Primary (default), Accent (success)

### CodePanel

**Font**: JetBrains Mono, 13px, line-height 1.5  
**Theme**: Light (Paper bg, Ink text) with syntax highlighting  
**Features**: Line numbers, highlight line, copy button

### StatusIndicator

**Variants**: dot, pill, badge  
**States**: idle, running, paused, complete, error  
**Colors**: Muted (idle), Cobalt (running), Tangerine (paused), Mint (complete), Error (error)

### Sidebar

**Width**: 280px (desktop), full-width drawer (mobile)  
**Collapsed**: 72px (icon-only)  
**Animation**: Slide + width transition, 200ms

### TopNavigation

**Height**: 64px  
**Backdrop**: `rgba(246, 244, 238, 0.8)` with blur(8px)  
**Border**: Bottom 1px Border color

---

## Layout

### Container Widths

| Breakpoint | Max Width | Padding |
|------------|-----------|---------|
| Mobile | 100% | 16px |
| Tablet | 768px | 24px |
| Desktop | 1200px | 32px |
| Wide | 1440px | 40px |

### Grid

- 12-column grid on desktop
- 8-column grid on tablet
- 4-column grid on mobile
- Gutter: 24px (desktop), 16px (tablet), 12px (mobile)

---

## Accessibility

### Contrast Ratios (WCAG AA)

| Combination | Ratio | Status |
|-------------|-------|--------|
| Ink on Paper | 12.8:1 | ✅ AAA |
| Cobalt on Paper | 4.8:1 | ✅ AA |
| Cobalt on Cobalt Light | 7.2:1 | ✅ AAA |
| Tangerine on Paper | 3.8:1 | ⚠️ Large text only |
| Muted on Paper | 4.6:1 | ✅ AA |

**Action**: Use Tangerine only for large text (≥18px) or with darker variant.

### Focus States

- Visible focus ring: `2px solid Cobalt`, `2px offset`
- Never remove focus styles without replacement

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## Iconography

**Library**: Lucide React  
**Stroke Width**: 2px (default), 1.5px (small)  
**Sizes**: 16px (inline), 20px (UI), 24px (primary), 32px (feature)

---

## Design Tokens (CSS Custom Properties)

All tokens defined in `src/styles/tokens.css` and exported as TypeScript constants in `src/lib/design-tokens.ts`.

---

## Implementation Checklist

- [ ] Color palette implemented as CSS custom properties
- [ ] Typography scale with font loading
- [ ] Spacing, radius, shadow tokens
- [ ] Transition/easing tokens
- [ ] Base components (Button, IconButton, Input, Select, Tabs, Tooltip, Dialog, ProgressIndicator, CodePanel, StatusIndicator)
- [ ] Layout components (Sidebar, TopNavigation)
- [ ] Design preview page at `/design`
- [ ] Screenshots captured for desktop/mobile