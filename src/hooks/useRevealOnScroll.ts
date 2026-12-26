import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight one-shot IntersectionObserver scroll reveal.
 * Zero scroll listeners, triggers once per section for snappy GPU transitions.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>(threshold = 0.16) {
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, revealed };
}
