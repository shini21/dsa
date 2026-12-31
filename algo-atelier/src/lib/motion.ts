import { Variants, Transition } from 'framer-motion';

/**
 * Common animation variants for consistent motion design
 */

// Fade in/out variants
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const fadeOut: Variants = {
  visible: { opacity: 1 },
  hidden: { opacity: 0 },
};

// Slide variants
export const slideUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const slideDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0 },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

// Scale variants
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

export const scaleOut: Variants = {
  visible: { opacity: 1, scale: 1 },
  hidden: { opacity: 0, scale: 0.9 },
};

// Stagger container for lists
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

// Page transition variants
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 12, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
};

// Modal/dialog variants
export const modalOverlay: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
};

export const modalContent: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.15, ease: [0.2, 0, 0, 1] } },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.15, ease: [0.2, 0, 0, 1] } },
  exit: { opacity: 0, scale: 0.95, y: 20, transition: { duration: 0.15, ease: [0.2, 0, 0, 1] } },
};

// Tooltip variants
export const tooltip: Variants = {
  hidden: { opacity: 0, scale: 0.9, transition: { duration: 0.1, ease: [0.2, 0, 0, 1] } },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.1, ease: [0.2, 0, 0, 1] } },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.1, ease: [0.2, 0, 0, 1] } },
};

// Dropdown/menu variants
export const dropdown: Variants = {
  hidden: { opacity: 0, y: -8, transition: { duration: 0.15, ease: [0.4, 0, 0.2, 1] } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.15, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.15, ease: [0.4, 0, 0.2, 1] } },
};

// Sidebar variants
export const sidebar: Variants = {
  closed: { x: -280, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } },
  open: { x: 0, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } },
};

export const sidebarCollapsed: Variants = {
  expanded: { width: 280, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } },
  collapsed: { width: 72, transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } },
};

// Tab indicator variants
export const tabIndicator: Variants = {
  initial: { width: 0, x: 0 },
  animate: (custom: { width: number; x: number }) => ({
    width: custom.width,
    x: custom.x,
    transition: { type: 'spring', stiffness: 500, damping: 30 },
  }),
};

// Button press variants
export const buttonPress: Variants = {
  initial: { scale: 1 },
  hover: { scale: 1.02 },
  tap: { scale: 0.98 },
};

// Input focus variants
export const inputFocus: Variants = {
  initial: { borderColor: 'var(--color-border-default)' },
  focus: { borderColor: 'var(--color-primary)', boxShadow: '0 0 0 3px var(--color-focus-ring)' },
};

// Card hover variants
export const cardHover: Variants = {
  initial: { y: 0, boxShadow: 'var(--shadow-sm)', transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } },
  hover: { y: -4, boxShadow: 'var(--shadow-md)', transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] } },
};

// Progress bar variants
export const progressBar: Variants = {
  initial: { width: '0%', transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
  animate: (custom: number) => ({
    width: `${custom}%`,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  }),
};

// Sorting bar variants
export const sortingBar: Variants = {
  default: {
    backgroundColor: 'var(--color-viz-default)',
    scale: 1,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
  comparing: {
    backgroundColor: 'var(--color-viz-comparing)',
    scaleY: 1.05,
    transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
  },
  swapping: {
    backgroundColor: 'var(--color-viz-swapping)',
    scaleY: 1.1,
    transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] },
  },
  sorted: {
    backgroundColor: 'var(--color-viz-sorted)',
    scale: 1,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
};

// Swap animation for two elements
export const swapVariants: Variants = {
  initial: { x: 0, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
  swap: (custom: { distance: number }) => ({
    x: custom.distance,
    transition: { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
  }),
  return: {
    x: 0,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
};

// Standard transitions
export const transitions = {
  fast: { duration: 0.12, ease: [0.4, 0, 0.2, 1] },
  normal: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
  slow: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  slower: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  spring: { type: 'spring', stiffness: 500, damping: 30 },
  springGentle: { type: 'spring', stiffness: 300, damping: 25 },
  springBouncy: { type: 'spring', stiffness: 400, damping: 20 },
} as const;

// Easing functions
export const easings = {
  standard: [0.4, 0, 0.2, 1],
  emphasized: [0.2, 0, 0, 1],
  decelerate: [0, 0, 0.2, 1],
  spring: [0.34, 1.56, 0.64, 1],
} as const;

// Reduced motion safe variants
export function getReducedMotionVariants<T extends Variants>(
  variants: T,
  reducedMotion: boolean
): T {
  if (!reducedMotion) return variants;

  const reduced: Partial<T> = {};
  for (const key in variants) {
    const variant = variants[key];
    if (typeof variant === 'object' && variant !== null) {
      (reduced as Record<string, unknown>)[key] = {
        ...variant,
        transition: { duration: 0 },
      };
    }
  }
  return { ...variants, ...reduced } as T;
}