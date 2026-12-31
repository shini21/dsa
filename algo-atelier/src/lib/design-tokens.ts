/**
 * Algo Atelier Design Tokens - TypeScript Constants
 * Use these for programmatic access to design values
 */

export const colors = {
  // Core
  paper: '#F6F4EE',
  paperDark: '#E8E4D8',
  ink: '#17202B',
  inkLight: '#2D3A4A',
  cobalt: '#315CE8',
  cobaltLight: '#E8EDFC',
  cobaltDark: '#1E3DB8',
  tangerine: '#F48A48',
  tangerineLight: '#FDEBD8',
  tangerineDark: '#D46B2E',
  mint: '#9DD9BE',
  mintLight: '#E8F7F0',
  mintDark: '#6BBC8F',
  muted: '#647080',
  mutedLight: '#9BA3AC',
  border: '#D8D2C8',

  // Semantic (Light)
  bg: '#F6F4EE',
  bgElevated: '#FFFFFF',
  textPrimary: '#17202B',
  textSecondary: '#647080',
  textMuted: '#9BA3AC',
  primary: '#315CE8',
  primaryHover: '#1E3DB8',
  primaryBg: '#E8EDFC',
  secondary: '#F48A48',
  secondaryHover: '#D46B2E',
  secondaryBg: '#FDEBD8',
  accent: '#9DD9BE',
  accentHover: '#6BBC8F',
  accentBg: '#E8F7F0',
  borderDefault: '#D8D2C8',
  borderFocus: '#315CE8',
  error: '#D44A4A',
  errorHover: '#B83838',
  errorBg: '#FDE8E8',
  focusRing: 'rgba(49, 92, 232, 0.3)',

  // Visualization
  vizDefault: '#D8D2C8',
  vizComparing: '#315CE8',
  vizSwapping: '#F48A48',
  vizSorted: '#9DD9BE',
  vizPivot: '#A855F7',
  vizCurrent: '#315CE8',
  vizSearchRange: 'rgba(49, 92, 232, 0.15)',
  vizEliminated: 'rgba(155, 163, 172, 0.4)',
} as const;

export const typography = {
  fontDisplay: 'Syne, system-ui, sans-serif',
  fontBody: 'DM Sans, system-ui, sans-serif',
  fontMono: 'JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace',

  size: {
    display: 'clamp(2.5rem, 5vw, 4.5rem)',
    h1: 'clamp(2rem, 3.5vw, 3rem)',
    h2: 'clamp(1.75rem, 3vw, 2.25rem)',
    h3: 'clamp(1.375rem, 2.5vw, 1.75rem)',
    h4: 'clamp(1.125rem, 2vw, 1.375rem)',
    bodyLg: '1.125rem',
    body: '1rem',
    bodySm: '0.875rem',
    caption: '0.75rem',
    code: '0.875rem',
    codeSm: '0.8125rem',
  },

  weight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  leading: {
    tight: 1.1,
    snug: 1.15,
    normal: 1.2,
    relaxed: 1.25,
    body: 1.6,
    code: 1.6,
  },

  tracking: {
    tight: '-0.02em',
    snug: '-0.01em',
    normal: '0',
    wide: '0.02em',
  },
} as const;

export const spacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
} as const;

export const radius = {
  none: '0',
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  full: '9999px',
} as const;

export const shadows = {
  xs: '0 1px 2px rgba(23, 32, 43, 0.05)',
  sm: '0 1px 3px rgba(23, 32, 43, 0.08), 0 1px 2px rgba(23, 32, 43, 0.06)',
  md: '0 4px 6px rgba(23, 32, 43, 0.07), 0 2px 4px rgba(23, 32, 43, 0.06)',
  lg: '0 10px 15px rgba(23, 32, 43, 0.1), 0 4px 6px rgba(23, 32, 43, 0.05)',
  xl: '0 20px 25px rgba(23, 32, 43, 0.15), 0 10px 10px rgba(23, 32, 43, 0.04)',
} as const;

export const transitions = {
  ease: {
    standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
    emphasized: 'cubic-bezier(0.2, 0, 0, 1)',
    decelerate: 'cubic-bezier(0, 0, 0.2, 1)',
    spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  duration: {
    instant: '0ms',
    fast: '120ms',
    normal: '200ms',
    slow: '300ms',
    slower: '400ms',
  },
} as const;

export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  modal: 400,
  popover: 500,
  tooltip: 600,
} as const;

export const layout = {
  containerMax: '1200px',
  containerWide: '1440px',
  sidebarWidth: '280px',
  sidebarCollapsed: '72px',
  topnavHeight: '64px',
  contentMax: '800px',
} as const;

export const breakpoints = {
  mobile: '480px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1440px',
} as const;