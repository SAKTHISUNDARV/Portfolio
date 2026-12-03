import { useEffect, useRef, useState } from 'react';

interface UseRevealOptions {
  /** Fraction of the element that must be visible before revealing (default 0.08). */
  threshold?: number;
  /** IntersectionObserver rootMargin (default slightly inside bottom viewport edge). */
  rootMargin?: string;
}

/**
 * Lightweight Intersection Observer hook for one-shot scroll-triggered reveals.
 * - Immediately reveals if `prefers-reduced-motion: reduce` is enabled.
 * - Immediately reveals if the element is already in or above the viewport on mount.
 * - Disconnects after the first reveal so animations never replay unnecessarily.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseRevealOptions = {}
) {
  const { threshold = 0.08, rootMargin = '0px 0px -36px 0px' } = options;
  const ref = useRef<T | null>(null);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [isSettled, setIsSettled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        setIsVisible(true);
        setIsSettled(true);
      }
    };

    if (mq.matches) {
      setPrefersReducedMotion(true);
      setIsVisible(true);
      setIsSettled(true);
    }

    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isVisible) return;

    const el = ref.current;
    if (!el) return;

    // Reveal immediately if already inside or scrolled past above the viewport
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setIsVisible(true);
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.96) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion, isVisible, threshold, rootMargin]);

  const markSettled = () => {
    if (!isSettled) {
      setIsSettled(true);
    }
  };

  return { ref, isVisible, isSettled, prefersReducedMotion, markSettled };
}
