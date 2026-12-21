'use client';

import { useSyncExternalStore } from 'react';
import { ANCHOR_DATE, toIso } from '@/lib/dates';

// Re-check when the visitor comes back to the tab, so a page left open overnight moves on.
const subscribe = (onChange: () => void) => {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
};

/** Today in the browser. The server render and first hydration pass use a fixed date, so they match. */
export const useToday = () => useSyncExternalStore(subscribe, () => toIso(new Date()), () => ANCHOR_DATE);

export const useHour = () => useSyncExternalStore(subscribe, () => new Date().getHours(), () => -1);
