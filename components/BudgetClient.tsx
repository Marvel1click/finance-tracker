'use client';

import { useMemo, useState } from 'react';
import Icon from './Icon';
import { money, moneyExact } from '@/lib/demoData';
import { shortDate } from '@/lib/dates';
import { PERIOD_DAYS, summarise } from '@/lib/ledger';
import { useTransactions } from '@/hooks/useLedger';

export default function BudgetClient() {
  const [active, setActive] = useState('All');
  const { today, transactions: all } = useTransactions();
  const totals = useMemo(() => summarise(all, today), [all, today]);
  const categories = totals.categories;
  const selected = active === 'All' ? null : categories.find(item => item.name === active);
  const transactions = all.filter(item => item.amount < 0 && (active === 'All' || item.category === active)).slice(0, 6);
  const totalSpent = totals.spent;
  const totalPlan = totals.planned;

  return <section className="shell py-10 sm:py-14">
    <div className="flex flex-wrap gap-2" role="group" aria-label="Category filter">{['All', ...categories.map(item => item.name)].map(name => <button type="button" key={name} aria-pressed={active === name} onClick={() => setActive(name)} className={`rounded-full px-4 py-2 text-sm font-bold ${active === name ? 'bg-[#29483f] text-white' : 'border border-[#d8d8cf] bg-white text-[#66706b]'}`}>{name === 'All' ? 'All categories' : name}</button>)}</div>
    <div className="mt-6 grid gap-4 sm:grid-cols-3"><article className="panel p-5"><p className="text-sm font-semibold text-[#66706b]">Planned</p><p className="mt-4 text-3xl font-bold">{money.format(totalPlan)}</p><p className="mt-2 text-xs text-[#5f6a65]">Across five flexible categories</p></article><article className="panel p-5"><p className="text-sm font-semibold text-[#66706b]">Used</p><p className="mt-4 text-3xl font-bold">{money.format(totalSpent)}</p><p className="mt-2 text-xs text-[#5f6a65]">{Math.round(totalSpent / totalPlan * 100)}% of this demo plan</p></article><article className="panel !bg-[#dfece4] p-5"><p className="text-sm font-semibold text-[#4d655d]">{totalPlan < totalSpent ? 'Over the plan by' : 'Still available'}</p><p className="mt-4 text-3xl font-bold">{money.format(Math.abs(totalPlan - totalSpent))}</p><p className="mt-2 text-xs text-[#5d7169]">Against the 30 day plan</p></article></div>
    <div className="mt-4 grid gap-4 [&>*]:min-w-0 xl:grid-cols-[1.15fr_.85fr]">
      <article className="panel p-5 sm:p-7"><div><p className="eyebrow">Category map</p><h2 className="mt-2 text-2xl font-bold">{active === 'All' ? `The last ${PERIOD_DAYS} days` : `${active} details`}</h2></div><div className="mt-6 space-y-5">{(selected ? [selected] : categories).map(item => { const progress = Math.min(100, Math.round(item.spent / item.plan * 100)); return <button type="button" key={item.name} onClick={() => setActive(item.name)} className="block w-full rounded-2xl border border-transparent p-3 text-left transition hover:border-[#d9dcd4] hover:bg-white"><div className="flex items-end justify-between gap-4"><div><p className="font-bold">{item.name}</p><p className="mt-1 text-xs text-[#5f6a65]">{money.format(item.spent)} used of {money.format(item.plan)}</p></div><p className="text-sm font-bold text-[#52635d]">{money.format(Math.abs(item.plan - item.spent))} {item.spent > item.plan ? 'over' : 'left'}</p></div><div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#e8e7e0]"><div className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: item.color }}/></div></button>})}</div>{selected ? <button type="button" onClick={() => setActive('All')} className="btn-secondary mt-5"><Icon name="arrow" className="h-4 w-4 rotate-180"/>Back to all categories</button> : null}</article>
      <article className="panel p-5 sm:p-7"><p className="eyebrow">Activity</p><h2 className="mt-2 text-2xl font-bold">{active === 'All' ? 'Recent spending' : `${active} entries`}</h2>{transactions.length ? <div className="mt-5 space-y-3">{transactions.map(item => <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#e4e3db] bg-white/60 p-4"><div><p className="font-semibold">{item.merchant}</p><p className="mt-1 text-xs text-[#5f6a65]">{item.category} · {shortDate(item.date)}</p></div><p className="font-mono text-sm font-bold">{moneyExact.format(item.amount)}</p></div>)}</div> : <div className="mt-5 rounded-2xl border border-dashed border-[#cfd3cc] p-10 text-center"><Icon name="receipt" className="mx-auto h-8 w-8 text-[#97a19c]"/><p className="mt-3 font-bold">No entries in this demo category</p></div>}<div className="mt-6 rounded-2xl bg-[#f1e6d7] p-5"><p className="font-bold">A useful prompt</p><p className="mt-2 text-sm leading-6 text-[#6d6259]">Could one flexible category be trimmed before the next planned bill? This is a reflective cue, not financial advice.</p></div></article>
    </div>
  </section>;
}
