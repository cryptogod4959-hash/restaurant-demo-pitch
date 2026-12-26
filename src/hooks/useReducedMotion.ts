'use client';

import { useEffect, useState, useCallback } from 'react';

export interface ReducedMotionOptions {
  getInitialValue?: () => boolean;
}

export function useReducedMotion(options: ReducedMotionOptions = {}): boolean {
  const { getInitialValue } = options;
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (getInitialValue) return getInitialValue();
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    setPrefersReducedMotion(mediaQuery.matches);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

export function useReducedMotionValue<T>(reducedValue: T, normalValue: T): T {
  const prefersReducedMotion = useReducedMotion();
  return prefersReducedMotion ? reducedValue : normalValue;
}

export function useAnimationConfig(
  normalConfig: { duration?: number; ease?: number[]; stagger?: number },
  reducedConfig?: { duration?: number; ease?: number[]; stagger?: number }
) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return {
      duration: 0.01,
      ease: [0, 0, 1, 1] as const,
      stagger: 0,
      ...reducedConfig,
    };
  }

  return {
    duration: 0.5,
    ease: [0.19, 1, 0.22, 1] as const,
    stagger: 0.1,
    ...normalConfig,
  };
}

export function useSpringConfig(
  normalConfig: { stiffness?: number; damping?: number; mass?: number },
  reducedConfig?: { stiffness?: number; damping?: number; mass?: number }
) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return {
      stiffness: 1000,
      damping: 500,
      mass: 1,
      ...reducedConfig,
    };
  }

  return {
    stiffness: 100,
    damping: 15,
    mass: 1,
    ...normalConfig,
  };
}

export const reducedMotionStyles = {
  transition: 'none !important',
  animation: 'none !important',
  transform: 'none !important',
} as const;

export function getReducedMotionStyles(prefersReducedMotion: boolean): React.CSSProperties {
  if (!prefersReducedMotion) return {};
  return {
    transitionDuration: '0.01ms',
    animationDuration: '0.01ms',
    animationIterationCount: 1,
    scrollBehavior: 'auto',
  };
}

export function useMatchMedia(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia(query);
    const handleChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    setMatches(mediaQuery.matches);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [query]);

  return matches;
}

export const usePrefersDarkMode = () => useMatchMedia('(prefers-color-scheme: dark)');
export const usePrefersHighContrast = () => useMatchMedia('(prefers-contrast: more)');
export const usePrefersReducedData = () => useMatchMedia('(prefers-reduced-data: reduce)');
export const usePrefersReducedTransparency = () => useMatchMedia('(prefers-reduced-transparency: reduce)');