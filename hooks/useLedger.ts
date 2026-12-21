'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { isGoal, isTransaction, parseList, seedGoals, seedTransactions, type Goal, type Transaction } from '@/lib/ledger';
import { useToday } from './useToday';

// Only what the visitor adds is stored. Sample data is rebuilt around today's date on every visit.
const TRANSACTIONS_KEY = 'luma-ledger-added-v2';
const GOALS_KEY = 'luma-ledger-goals-v2';
const OLD_KEYS = ['luma-ledger-transactions-v1', 'luma-ledger-goals-v1'];
const EVENT = 'luma-ledger-storage';

// Used when the browser blocks storage, so additions still work for the visit.
const memory = new Map<string, string>();

function read(key: string) {
  const held = memory.get(key);
  if (held !== undefined) return held;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
    memory.delete(key);
  } catch {
    memory.set(key, value);
  }
  window.dispatchEvent(new Event(EVENT));
}

export function resetDemoData() {
  memory.clear();
  try {
    [TRANSACTIONS_KEY, GOALS_KEY, ...OLD_KEYS].forEach(key => window.localStorage.removeItem(key));
  } catch {
    // Storage blocked: clearing the in-memory copy above is all there is to do.
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

const useStored = (key: string) => useSyncExternalStore(subscribe, () => read(key), () => null);

export function useTransactions() {
  const today = useToday();
  const raw = useStored(TRANSACTIONS_KEY);
  const transactions = useMemo(
    () => [...parseList(raw, isTransaction), ...seedTransactions(today)].sort((a, b) => b.date.localeCompare(a.date)),
    [raw, today],
  );
  const add = useCallback((item: Transaction) => {
    write(TRANSACTIONS_KEY, JSON.stringify([item, ...parseList(read(TRANSACTIONS_KEY), isTransaction)]));
  }, []);
  return { today, transactions, add };
}

export function useGoals() {
  const today = useToday();
  const raw = useStored(GOALS_KEY);
  const goals = useMemo(() => [...seedGoals(today), ...parseList(raw, isGoal)], [raw, today]);
  const add = useCallback((goal: Goal) => {
    write(GOALS_KEY, JSON.stringify([...parseList(read(GOALS_KEY), isGoal), goal]));
  }, []);
  return { today, goals, add };
}
