'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';

const eventName = 'luma-ledger-storage';

export function useLocalStorageList<T>(key: string, initial: T[]) {
  const fallback = useMemo(() => JSON.stringify(initial), [initial]);
  const subscribe = useCallback((onStoreChange: () => void) => {
    window.addEventListener('storage', onStoreChange);
    window.addEventListener(eventName, onStoreChange);
    return () => { window.removeEventListener('storage', onStoreChange); window.removeEventListener(eventName, onStoreChange); };
  }, []);
  const getSnapshot = useCallback(() => window.localStorage.getItem(key) ?? fallback, [fallback, key]);
  const serialized = useSyncExternalStore(subscribe, getSnapshot, () => fallback);
  const items = useMemo(() => { try { return JSON.parse(serialized) as T[]; } catch { return initial; } }, [initial, serialized]);
  const setItems = useCallback((next: T[]) => {
    try { window.localStorage.setItem(key, JSON.stringify(next)); window.dispatchEvent(new Event(eventName)); } catch { /* Continue with the static demo if storage is unavailable. */ }
  }, [key]);
  return [items, setItems] as const;
}
