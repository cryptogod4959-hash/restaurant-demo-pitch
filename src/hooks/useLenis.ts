'use client';

import { useEffect, useRef, useCallback } from 'react';

export interface LenisOptions {
  wrapper?: HTMLElement | Element | Window;
  content?: HTMLElement | Element;
  eventsTarget?: HTMLElement | Element | Window;
  smoothWheel?: boolean;
  syncTouch?: boolean;
  syncTouchLerp?: number;
  touchInertiaExponent?: number;
  duration?: number;
  easing?: (t: number) => number;
  lerp?: number;
  infinite?: boolean;
  orientation?: 'vertical' | 'horizontal';
  gestureOrientation?: 'vertical' | 'horizontal' | 'both';
  touchMultiplier?: number;
  wheelMultiplier?: number;
  autoResize?: boolean;
  prevent?: (node: HTMLElement) => boolean;
  virtualScroll?: (data: any) => boolean;
  overscroll?: boolean;
  autoRaf?: boolean;
  anchors?: boolean | any;
  autoToggle?: boolean;
  allowNestedScroll?: boolean | 'smooth';
  naiveDimensions?: boolean;
  stopInertiaOnNavigate?: boolean;
  respectReducedMotion?: boolean;
}

export interface LenisInstance {
  scrollTo: (target: number | string | Element, options?: {
    offset?: number;
    immediate?: boolean;
    lock?: boolean;
    lerp?: number;
    duration?: number;
    easing?: (t: number) => number;
    onStart?: () => void;
    onComplete?: () => void;
    force?: boolean;
    userData?: Record<string, unknown>;
  }) => void;
  scrollBy: (delta: number, options?: { duration?: number; easing?: (t: number) => number }) => void;
  resize: () => void;
  destroy: () => void;
  raf: (time: number) => void;
  on: (event: 'scroll' | 'virtual-scroll', callback: (lenis: any) => void) => () => void;
  off: (event: 'scroll' | 'virtual-scroll', callback: (lenis: any) => void) => void;
  start: () => void;
  stop: () => void;
  lock: () => void;
  unlock: () => void;
  reset: () => void;
  scroll: number;
  limit: number;
  progress: number;
  isScrolling: boolean | 'native' | 'smooth';
  isStopped: boolean;
  isLocked: boolean;
  isSmooth: boolean;
}

let lenisInstance: LenisInstance | null = null;
let initializationPromise: Promise<LenisInstance | null> | null = null;

export function useLenis(options: LenisOptions = {}): LenisInstance | null {
  const optionsRef = useRef(options);
  const instanceRef = useRef<LenisInstance | null>(null);
  const isInitialized = useRef(false);

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const initializeLenis = useCallback(async (): Promise<LenisInstance | null> => {
    if (initializationPromise) {
      return initializationPromise;
    }

    initializationPromise = (async () => {
      if (lenisInstance) {
        return lenisInstance;
      }

      if (typeof window === 'undefined') {
        return null;
      }

      try {
        const Lenis = (await import('lenis')).default;
        const instance = new Lenis({
          wrapper: optionsRef.current.wrapper ?? document.documentElement,
          content: optionsRef.current.content ?? document.documentElement,
          duration: optionsRef.current.duration ?? 1.2,
          easing: optionsRef.current.easing ?? ((t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))),
          orientation: optionsRef.current.orientation ?? 'vertical',
          gestureOrientation: optionsRef.current.gestureOrientation ?? 'vertical',
          smoothWheel: optionsRef.current.smoothWheel ?? true,
          syncTouch: optionsRef.current.syncTouch ?? false,
          touchMultiplier: optionsRef.current.touchMultiplier ?? 2,
          wheelMultiplier: optionsRef.current.wheelMultiplier ?? 1,
          infinite: optionsRef.current.infinite ?? false,
          lerp: optionsRef.current.lerp ?? 0.1,
          autoResize: optionsRef.current.autoResize ?? true,
        });

        // Add scrollBy method since Lenis doesn't have it natively
        const originalScrollTo = instance.scrollTo.bind(instance);
        (instance as any).scrollBy = (delta: number, options?: { duration?: number; easing?: (t: number) => number }) => {
          originalScrollTo(instance.scroll + delta, options);
        };

        function raf(time: number) {
          instance.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        lenisInstance = instance as any;
        return lenisInstance;
      } catch {
        return null;
      }
    })();

    return initializationPromise;
  }, []);

  useEffect(() => {
    let mounted = true;

    initializeLenis().then((instance) => {
      if (mounted && instance) {
        instanceRef.current = instance;
        isInitialized.current = true;
      }
    });

    return () => {
      mounted = false;
    };
  }, [initializeLenis]);

  const scrollTo = useCallback(
    (target: number | string | Element, scrollOptions?: {
      offset?: number;
      immediate?: boolean;
      duration?: number;
      easing?: (t: number) => number;
      onComplete?: () => void;
    }) => {
      instanceRef.current?.scrollTo(target, scrollOptions);
    },
    []
  );

  const scrollBy = useCallback(
    (delta: number, scrollOptions?: { duration?: number; easing?: (t: number) => number }) => {
      instanceRef.current?.scrollBy(delta, scrollOptions);
    },
    []
  );

  const resize = useCallback(() => {
    instanceRef.current?.resize();
  }, []);

  const destroy = useCallback(() => {
    instanceRef.current?.destroy();
    lenisInstance = null;
    initializationPromise = null;
    isInitialized.current = false;
  }, []);

  const on = useCallback(
    (event: 'scroll' | 'virtual-scroll', callback: (lenis: any) => void) => {
      return instanceRef.current?.on(event, callback) ?? (() => {});
    },
    []
  );

  const off = useCallback(
    (event: 'scroll' | 'virtual-scroll', callback: (lenis: any) => void) => {
      instanceRef.current?.off(event, callback);
    },
    []
  );

  return instanceRef.current
    ? {
        scrollTo,
        scrollBy,
        resize,
        destroy,
        raf: (time: number) => instanceRef.current?.raf(time),
        on,
        off,
        start: instanceRef.current.start,
        stop: instanceRef.current.stop,
        lock: instanceRef.current.lock,
        unlock: instanceRef.current.unlock,
        reset: instanceRef.current.reset,
        scroll: instanceRef.current.scroll,
        limit: instanceRef.current.limit,
        progress: instanceRef.current.progress,
        isScrolling: instanceRef.current.isScrolling,
        isStopped: instanceRef.current.isStopped,
        isLocked: instanceRef.current.isLocked,
        isSmooth: instanceRef.current.isSmooth,
      }
    : null;
}

export function getLenisInstance(): LenisInstance | null {
  return lenisInstance;
}

export async function initLenis(options?: LenisOptions): Promise<LenisInstance | null> {
  if (lenisInstance) return lenisInstance;

  if (typeof window === 'undefined') return null;

  try {
    const Lenis = (await import('lenis')).default;
    const instance = new Lenis({
      wrapper: options?.wrapper ?? document.documentElement,
      content: options?.content ?? document.documentElement,
      duration: options?.duration ?? 1.2,
      easing: options?.easing ?? ((t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))),
      orientation: options?.orientation ?? 'vertical',
      gestureOrientation: options?.gestureOrientation ?? 'vertical',
      smoothWheel: options?.smoothWheel ?? true,
      syncTouch: options?.syncTouch ?? false,
      touchMultiplier: options?.touchMultiplier ?? 2,
      wheelMultiplier: options?.wheelMultiplier ?? 1,
      infinite: options?.infinite ?? false,
      lerp: options?.lerp ?? 0.1,
      autoResize: options?.autoResize ?? true,
    });

    (instance as any).scrollBy = (delta: number, opts?: any) => {
      instance.scrollTo(instance.scroll + delta, opts);
    };

    function raf(time: number) {
      instance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenisInstance = instance as any;
    return lenisInstance;
  } catch {
    return null;
  }
}

export function destroyLenis(): void {
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
    initializationPromise = null;
  }
}