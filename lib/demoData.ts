export const categoryPlans = [
  { name: 'Home', plan: 1500, color: '#42655a' },
  { name: 'Groceries', plan: 520, color: '#d88a3d' },
  { name: 'Bills', plan: 360, color: '#7a8f87' },
  { name: 'Everyday', plan: 420, color: '#e9aa73' },
  { name: 'Transport', plan: 300, color: '#95aa9f' },
];

export const totalPlan = categoryPlans.reduce((sum, item) => sum + item.plan, 0);

/** Fictional totals for the four months before the current 30 days, oldest first. */
export const pastFlow = [
  { income: 5200, spending: 2610 },
  { income: 5400, spending: 2730 },
  { income: 5250, spending: 2540 },
  { income: 5500, spending: 2690 },
];

export const holdings = [
  { name: 'Global shares', value: 8650, allocation: 58, change: 2.4, color: '#42655a' },
  { name: 'Government bonds', value: 3725, allocation: 25, change: 0.6, color: '#89a096' },
  { name: 'Cash reserve', value: 1788, allocation: 12, change: 0, color: '#d9a169' },
  { name: 'Property fund', value: 745, allocation: 5, change: -0.8, color: '#c5d2cb' },
];

export const holdingsTotal = holdings.reduce((sum, item) => sum + item.value, 0);

export const monthlyContribution = 240;

export const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });
export const moneyExact = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2 });
