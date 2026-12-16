import { useEffect, useRef, useState } from 'react';

/**
 * Restrained, GPU-accelerated subtle vertical parallax for featured editorial/factory frames.
 * Disabled automatically on mobile viewports (< 768px) and when prefers-reduced-motion is active.
 */
export function useSubtleParallax(maxOffset = 14) {
  const ref = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId = null;

    const update = () => {
      rafId = null;
      if (window.innerWidth < 768) {
        setOffset(0);
        return;
      }
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < 0 || rect.top > vh) return;

      // Normalized progress from -1 (bottom of screen) to +1 (top of screen)
      const centerProgress = (vh / 2 - (rect.top + rect.height / 2)) / (vh / 2);
      const clamped = Math.max(-1, Math.min(1, centerProgress));
      setOffset(Number((clamped * maxOffset).toFixed(2)));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [maxOffset]);

  return [ref, offset];
}
