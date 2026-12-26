'use client';

import { useEffect, useState, useCallback, useRef } from 'react';

export interface ScrollPosition {
  x: number;
  y: number;
  progress: number;
  direction: 'up' | 'down' | 'left' | 'right' | 'none';
  velocity: number;
}

export interface ScrollOptions {
  throttle?: number;
  offset?: number;
  container?: HTMLElement | Window | null;
}

export function useScroll(options: ScrollOptions = {}): ScrollPosition {
  const { throttle = 16, offset = 0, container = typeof window !== 'undefined' ? window : null } = options;
  const [scrollPosition, setScrollPosition] = useState<ScrollPosition>({
    x: 0,
    y: 0,
    progress: 0,
    direction: 'none',
    velocity: 0,
  });
  const lastPosition = useRef({ x: 0, y: 0, time: 0 });
  const throttleRef = useRef<number | null>(null);

  const updateScrollPosition = useCallback(() => {
    if (!container) return;

    let x = 0;
    let y = 0;
    let scrollHeight = 0;
    let clientHeight = 0;

    if (container === window) {
      x = window.scrollX;
      y = window.scrollY;
      scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      clientHeight = window.innerHeight;
    } else if (container instanceof HTMLElement) {
      x = container.scrollLeft;
      y = container.scrollTop;
      scrollHeight = container.scrollHeight - container.clientHeight;
      clientHeight = container.clientHeight;
    }

    const progress = scrollHeight > 0 ? clamp(y / scrollHeight, 0, 1) : 0;
    const now = performance.now();
    const timeDelta = now - lastPosition.current.time;
    const velocity = timeDelta > 0 ? Math.abs(y - lastPosition.current.y) / timeDelta : 0;

    let direction: ScrollPosition['direction'] = 'none';
    if (y > lastPosition.current.y) direction = 'down';
    else if (y < lastPosition.current.y) direction = 'up';
    else if (x > lastPosition.current.x) direction = 'right';
    else if (x < lastPosition.current.x) direction = 'left';

    setScrollPosition({
      x,
      y: y + offset,
      progress,
      direction,
      velocity: velocity * 1000,
    });

    lastPosition.current = { x, y, time: now };
  }, [container, offset]);

  useEffect(() => {
    if (!container) return;

    const handleScroll = () => {
      if (throttleRef.current) return;

      throttleRef.current = window.setTimeout(() => {
        updateScrollPosition();
        throttleRef.current = null;
      }, throttle);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    updateScrollPosition();

    return () => {
      container.removeEventListener('scroll', handleScroll);
      if (throttleRef.current) {
        clearTimeout(throttleRef.current);
      }
    };
  }, [container, throttle, updateScrollPosition]);

  return scrollPosition;
}

export function useScrollProgress(
  elementRef: React.RefObject<HTMLElement>,
  options: { offset?: number; container?: HTMLElement | Window | null } = {}
): number {
  const { offset = 0, container = typeof window !== 'undefined' ? window : null } = options;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!elementRef.current || !container) return;

    const updateProgress = () => {
      const element = elementRef.current!;
      const rect = element.getBoundingClientRect();

      let viewportHeight: number;
      let scrollTop: number;

      if (container === window) {
        viewportHeight = window.innerHeight;
        scrollTop = window.scrollY;
      } else if (container instanceof HTMLElement) {
        viewportHeight = container.clientHeight;
        scrollTop = container.scrollTop;
      } else {
        return;
      }

      const elementTop = rect.top + scrollTop;
      const elementHeight = rect.height;
      const start = elementTop - viewportHeight + offset;
      const end = elementTop + elementHeight - offset;
      const current = scrollTop;

      const p = clamp((current - start) / (end - start), 0, 1);
      setProgress(p);
    };

    const handleScroll = () => updateProgress();
    container.addEventListener('scroll', handleScroll, { passive: true });
    updateProgress();

    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [elementRef, container, offset]);

  return progress;
}

export function useElementInView(
  elementRef: React.RefObject<HTMLElement>,
  options: { threshold?: number; rootMargin?: string; once?: boolean } = {}
): boolean {
  const { threshold = 0, rootMargin = '0px', once = false } = options;
  const [isInView, setIsInView] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    const element = elementRef.current;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once && observerRef.current) {
            observerRef.current.unobserve(element);
          }
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observerRef.current.observe(element);

    return () => {
      observerRef.current?.disconnect();
    };
  }, [elementRef, threshold, rootMargin, once]);

  return isInView;
}

export function useParallax(
  elementRef: React.RefObject<HTMLElement>,
  options: { speed?: number; direction?: 'vertical' | 'horizontal'; container?: HTMLElement | Window | null } = {}
): { transform: string } {
  const { speed = 0.5, direction = 'vertical', container = typeof window !== 'undefined' ? window : null } = options;
  const [transform, setTransform] = useState('translate3d(0, 0, 0)');

  useEffect(() => {
    if (!elementRef.current || !container) return;

    const element = elementRef.current;

    const updateParallax = () => {
      const rect = element.getBoundingClientRect();
      let scrollPosition: number;

      if (container === window) {
        scrollPosition = direction === 'vertical' ? window.scrollY : window.scrollX;
      } else if (container instanceof HTMLElement) {
        scrollPosition = direction === 'vertical' ? container.scrollTop : container.scrollLeft;
      } else {
        return;
      }

      const elementCenter = direction === 'vertical'
        ? rect.top + rect.height / 2
        : rect.left + rect.width / 2;
      const viewportCenter = direction === 'vertical'
        ? (container === window ? window.innerHeight : (container as HTMLElement).clientHeight) / 2
        : (container === window ? window.innerWidth : (container as HTMLElement).clientWidth) / 2;

      const distance = (elementCenter - viewportCenter - scrollPosition) * speed;
      const value = Math.round(distance * 100) / 100;

      if (direction === 'vertical') {
        setTransform(`translate3d(0, ${value}px, 0)`);
      } else {
        setTransform(`translate3d(${value}px, 0, 0)`);
      }
    };

    const handleScroll = () => updateParallax();
    container.addEventListener('scroll', handleScroll, { passive: true });
    updateParallax();

    return () => {
      container.removeEventListener('scroll', handleScroll);
    };
  }, [elementRef, container, speed, direction]);

  return { transform };
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}