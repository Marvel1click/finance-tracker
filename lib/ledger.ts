import { addDays, monthName } from './dates';
import { categoryPlans, pastFlow, totalPlan } from './demoData';

export type Transaction = { id: string; merchant: string; category: string; amount: number; date: string };
export type Goal = { id: string; name: string; target: number; current: number; deadline: string };

/** Length of the rolling window behind every "last 30 days" figure. */
export const PERIOD_DAYS = 30;

// [days before today, merchant, category, amount]
const seed: [number, string, string, number][] = [
  [1, 'North & Pine Market', 'Groceries', -64.2],
  [2, 'Willow Coffee', 'Everyday', -8.6],
  [3, 'Salary deposit', 'Income', 2750],
  [4, 'Cityline Energy', 'Bills', -92.8],
  [5, 'Oak Street Rent', 'Home', -1420],
  [6, 'Lantern Cinema', 'Everyday', -28],
  [7, 'City Travel pass', 'Transport', -96],
  [8, 'North & Pine Market', 'Groceries', -96.4],
  [9, 'Riverside Water', 'Bills', -41.2],
  [11, 'Harbour Kitchen', 'Everyday', -62.5],
  [12, 'Council tax', 'Bills', -140],
  [14, 'North & Pine Market', 'Groceries', -112.7],
  [17, 'Salary deposit', 'Income', 2750],
  [17, 'Corner Chemist', 'Everyday', -19.4],
  [19, 'Station Fuel', 'Transport', -68],
  [21, 'North & Pine Market', 'Groceries', -78.3],
  [23, 'Fern & Field', 'Everyday', -119.5],
  [27, 'North & Pine Market', 'Groceries', -34.4],
];

export const seedTransactions = (today: string): Transaction[] =>
  seed.map(([daysAgo, merchant, category, amount], index) => ({
    id: `seed-${index}`,
    merchant,
    category,
    amount,
    date: addDays(today, -daysAgo),
  }));

export const upcomingBills = (today: string) =>
  [
    { name: 'Broadband', days: 1, amount: 38 },
    { name: 'Council tax', days: 4, amount: 140 },
    { name: 'Mobile plan', days: 7, amount: 22 },
  ].map(({ days, ...bill }) => ({ ...bill, due: addDays(today, days) }));

export const seedGoals = (today: string): Goal[] => [
  { id: 'goal-1', name: 'Comfort cushion', target: 6000, current: 4150, deadline: addDays(today, 180) },
  { id: 'goal-2', name: 'Coastal week away', target: 1800, current: 760, deadline: addDays(today, 270) },
];

// Sums are done in pence so repeated additions never drift.
const sum = (amounts: number[]) => amounts.reduce((total, amount) => total + Math.round(amount * 100), 0) / 100;

export function summarise(transactions: Transaction[], today: string, days = PERIOD_DAYS) {
  const from = addDays(today, 1 - days);
  const recent = transactions.filter(item => item.date >= from && item.date <= today);
  const outgoing = recent.filter(item => item.amount < 0);
  const income = sum(recent.filter(item => item.amount > 0).map(item => item.amount));
  const spent = sum(outgoing.map(item => -item.amount));
  return {
    income,
    spent,
    left: sum([income, -spent]),
    planned: totalPlan,
    remaining: sum([totalPlan, -spent]),
    categories: categoryPlans.map(category => ({
      ...category,
      spent: sum(outgoing.filter(item => item.category === category.name).map(item => -item.amount)),
    })),
  };
}

/** Chart rows: four fictional past months, then the live last 30 days. */
export function cashFlow(today: string, totals: { income: number; spent: number; left: number }) {
  const past = pastFlow.map((month, index) => ({
    month: monthName(today, pastFlow.length - index),
    income: month.income,
    spending: month.spending,
    left: month.income - month.spending,
  }));
  return [...past, { month: 'Last 30 days', income: totals.income, spending: totals.spent, left: totals.left }];
}

type Guard<T> = (value: unknown) => value is T;

const record = (value: unknown): Record<string, unknown> => (typeof value === 'object' && value ? value as Record<string, unknown> : {});
const text = (value: unknown) => typeof value === 'string' && value.length > 0;
const finite = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value);
const isoDate = (value: unknown) => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);

export const isTransaction: Guard<Transaction> = (value): value is Transaction => {
  const item = record(value);
  return text(item.id) && text(item.merchant) && text(item.category) && finite(item.amount) && isoDate(item.date);
};

export const isGoal: Guard<Goal> = (value): value is Goal => {
  const item = record(value);
  return text(item.id) && text(item.name) && finite(item.target) && item.target > 0 && finite(item.current) && isoDate(item.deadline);
};

/** Anything corrupted or in an old shape is dropped rather than crashing the page. */
export function parseList<T>(raw: string | null, guard: Guard<T>): T[] {
  try {
    const parsed: unknown = JSON.parse(raw ?? '[]');
    return Array.isArray(parsed) ? parsed.filter(guard) : [];
  } catch {
    return [];
  }
}
