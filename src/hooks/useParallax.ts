import { RefObject, useEffect } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type Subscriber = () => void;

const subscribers = new Set<Subscriber>();
let rafId = 0;
let listenersAttached = false;

function flush() {
  rafId = 0;
  subscribers.forEach((fn) => fn());
}

function schedule() {
  if (!rafId) {
    rafId = window.requestAnimationFrame(flush);
  }
}

function subscribe(fn: Subscriber): () => void {
  subscribers.add(fn);
  if (!listenersAttached && typeof window !== 'undefined') {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    listenersAttached = true;
  }
  fn();
  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0 && listenersAttached) {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      listenersAttached = false;
    }
  };
}

/**
 * Writes viewport-relative progress (--p in [-1.2..1.2]) directly to the element's
 * CSS custom property inside a shared scroll loop. Zero React re-renders.
 */
export function useParallaxVar(ref: RefObject<HTMLElement | null>, enabled = true): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!enabled || prefersReducedMotion()) {
      el.style.setProperty('--p', '0');
      return;
    }

    return subscribe(() => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Skip DOM writes for sections far outside the viewport
      if (rect.bottom < -vh || rect.top > vh * 2) return;
      const centerOffset = rect.top + rect.height * 0.5 - vh * 0.5;
      const normalized = Math.max(
        -1.2,
        Math.min(1.2, centerOffset / (vh * 0.75 + rect.height * 0.35))
      );
      node.style.setProperty('--p', normalized.toFixed(4));
    });
  }, [ref, enabled]);
}

/**
 * Writes clamped scrollY (--sy in [0..maxPx]) directly onto the hero element's
 * CSS custom properties (--sy, --hero-fade, --hero-side-fade). Zero React re-renders.
 */
export function useHeroParallaxVar(ref: RefObject<HTMLElement | null>, maxPx = 960): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.setProperty('--sy', '0');
      el.style.setProperty('--hero-fade', '1');
      el.style.setProperty('--hero-side-fade', '1');
      el.style.setProperty('--hero-mark-fade', '1');
      return;
    }

    return subscribe(() => {
      const node = ref.current;
      if (!node) return;
      const y = Math.min(maxPx, Math.max(0, window.scrollY));
      node.style.setProperty('--sy', y.toFixed(1));
      node.style.setProperty('--hero-fade', Math.max(0, 1 - y / 720).toFixed(3));
      node.style.setProperty('--hero-side-fade', Math.max(0, 1 - y / 640).toFixed(3));
      node.style.setProperty('--hero-mark-fade', Math.max(0.18, 1 - y / 650).toFixed(3));
    });
  }, [ref, maxPx]);
}
