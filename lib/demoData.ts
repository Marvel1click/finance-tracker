export type Transaction = { id: string; merchant: string; category: string; amount: number; date: string; note?: string };
export type Goal = { id: string; name: string; target: number; current: number; deadline: string };

export const monthlyFlow = [
  { month: 'Apr', income: 5200, spending: 3890, saved: 1310 },
  { month: 'May', income: 5400, spending: 4020, saved: 1380 },
  { month: 'Jun', income: 5250, spending: 3720, saved: 1530 },
  { month: 'Jul', income: 5600, spending: 3980, saved: 1620 },
  { month: 'Aug', income: 5500, spending: 3840, saved: 1660 },
];

export const initialTransactions: Transaction[] = [
  { id: 'tx-1', merchant: 'North & Pine Market', category: 'Groceries', amount: -64.2, date: '2026-08-21' },
  { id: 'tx-2', merchant: 'Salary deposit', category: 'Income', amount: 2750, date: '2026-08-20' },
  { id: 'tx-3', merchant: 'Cityline Energy', category: 'Bills', amount: -92.8, date: '2026-08-19' },
  { id: 'tx-4', merchant: 'Willow Coffee', category: 'Everyday', amount: -8.6, date: '2026-08-18' },
  { id: 'tx-5', merchant: 'Oak Street Rent', category: 'Home', amount: -1420, date: '2026-08-16' },
];

export const categories = [
  { name: 'Home', spent: 1420, plan: 1500, color: '#42655a' },
  { name: 'Groceries', spent: 386, plan: 520, color: '#d88a3d' },
  { name: 'Bills', spent: 274, plan: 360, color: '#7a8f87' },
  { name: 'Everyday', spent: 238, plan: 420, color: '#e9aa73' },
  { name: 'Transport', spent: 164, plan: 300, color: '#95aa9f' },
];

export const initialGoals: Goal[] = [
  { id: 'goal-1', name: 'Comfort cushion', target: 6000, current: 4150, deadline: '2027-02-28' },
  { id: 'goal-2', name: 'Coastal week away', target: 1800, current: 760, deadline: '2027-06-30' },
];

export const holdings = [
  { name: 'Global shares', value: 8650, allocation: 58, change: 2.4 },
  { name: 'Government bonds', value: 3725, allocation: 25, change: 0.6 },
  { name: 'Cash reserve', value: 1788, allocation: 12, change: 0 },
  { name: 'Property fund', value: 745, allocation: 5, change: -0.8 },
];

export const plannedBills = [
  { name: 'Broadband', due: '24 Aug', amount: 38 },
  { name: 'Council tax', due: '27 Aug', amount: 154 },
  { name: 'Mobile plan', due: '30 Aug', amount: 22 },
];

export const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
export const moneyExact = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2 });
