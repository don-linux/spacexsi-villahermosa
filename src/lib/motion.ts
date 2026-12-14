'use client';

import { useSyncExternalStore } from 'react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const listeners = new Set<() => void>();
let media: MediaQueryList | null = null;

function emit() {
  for (const listener of listeners) listener();
}

function query() {
  media ??= window.matchMedia(REDUCED_MOTION_QUERY);
  return media;
}

function subscribeReducedMotion(onChange: () => void) {
  const list = query();
  if (listeners.size === 0) list.addEventListener('change', emit);
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0) {
      list.removeEventListener('change', emit);
      media = null;
    }
  };
}

function prefersReducedMotion() {
  return query().matches;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);
}
