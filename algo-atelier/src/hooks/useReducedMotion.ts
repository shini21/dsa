'use client';

import { useEffect, useState } from 'react';

export function useReducedMotion(): boolean {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return reducedMotion;
}

export function useAnimationConfig() {
  const reducedMotion = useReducedMotion();

  return {
    reducedMotion,
    duration: reducedMotion ? 0 : undefined,
    transition: reducedMotion
      ? { duration: 0 }
      : { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
    spring: reducedMotion
      ? { duration: 0 }
      : { type: 'spring', stiffness: 500, damping: 30 },
  };
}