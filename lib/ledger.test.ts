import { describe, expect, it } from 'vitest';
import { categoryPlans, holdings, holdingsTotal } from './demoData';
import { isGoal, isTransaction, parseList, seedGoals, seedTransactions, summarise, upcomingBills, type Transaction } from './ledger';

const today = '2027-01-03';

describe('ledger totals', () => {
  const seed = seedTransactions(today);

  it('adds up from the transactions', () => {
    const totals = summarise(seed, today);
    expect(totals.income).toBe(5500);
    expect(totals.spent).toBe(2482);
    expect(totals.left).toBe(3018);
    expect(totals.categories.map(item => item.spent)).toEqual([1420, 386, 274, 238, 164]);
    expect(totals.categories.reduce((sum, item) => sum + item.spent, 0)).toBe(totals.spent);
    expect(totals.planned).toBe(categoryPlans.reduce((sum, item) => sum + item.plan, 0));
    expect(totals.remaining).toBe(618);
  });

  it('includes a new transaction everywhere, without floating point drift', () => {
    const added: Transaction = { id: 'a', merchant: 'Test', category: 'Everyday', amount: -0.1, date: today };
    const totals = summarise([added, ...seed], today);
    expect(totals.spent).toBe(2482.1);
    expect(totals.categories.find(item => item.name === 'Everyday')?.spent).toBe(238.1);
  });

  it('leaves out anything older than 30 days or dated in the future', () => {
    const old: Transaction = { id: 'o', merchant: 'Old', category: 'Home', amount: -10, date: '2026-12-04' };
    const future: Transaction = { ...old, id: 'f', date: '2027-01-04' };
    expect(summarise([...seed, old, future], today).spent).toBe(2482);
    expect(summarise([...seed, { ...old, date: '2026-12-05' }], today).spent).toBe(2492);
  });

  it('keeps bills and goal dates ahead of today', () => {
    expect(upcomingBills(today).every(bill => bill.due > today)).toBe(true);
    expect(seedGoals(today).every(goal => goal.deadline > today)).toBe(true);
  });

  it('has holdings that add up to the quoted total', () => {
    expect(holdingsTotal).toBe(14908);
    expect(holdings.reduce((sum, item) => sum + item.allocation, 0)).toBe(100);
  });
});

describe('stored data', () => {
  it.each([null, '', 'nope', '{}', '42', 'null'])('treats %j as empty', raw => {
    expect(parseList(raw, isTransaction)).toEqual([]);
  });
  it('drops entries with the wrong shape', () => {
    const good = { id: 'a', merchant: 'M', category: 'Home', amount: -1, date: '2027-01-01' };
    expect(parseList(JSON.stringify([good, null, 5, { ...good, amount: '1' }, { ...good, date: 'soon' }]), isTransaction)).toEqual([good]);
    expect(parseList(JSON.stringify([{ id: 'g', name: 'N', target: 0, current: 0, deadline: '2027-01-01' }]), isGoal)).toEqual([]);
  });
});
