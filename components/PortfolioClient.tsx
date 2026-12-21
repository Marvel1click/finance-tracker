'use client';

import { useState } from 'react';
import Icon from './Icon';
import { holdings, holdingsTotal, money, monthlyContribution } from '@/lib/demoData';
import { addDays, shortDate } from '@/lib/dates';
import { useToday } from '@/hooks/useToday';

const slices = holdings.map((item, index) => {
  const start = holdings.slice(0, index).reduce((total, other) => total + other.allocation, 0);
  return `${item.color} ${start}% ${start + item.allocation}%`;
});
const allocation = `conic-gradient(${slices.join(', ')})`;

export default function PortfolioClient() {
  const [filter, setFilter] = useState<'All' | 'Rising' | 'Steady' | 'Cooling'>('All');
  const today = useToday();
  const visible = holdings.filter(item => filter === 'All' || (filter === 'Rising' ? item.change > 0 : filter === 'Steady' ? item.change === 0 : item.change < 0));
  return <section className="shell py-10 sm:py-14">
    <div className="grid gap-4 [&>*]:min-w-0 xl:grid-cols-[.8fr_1.2fr]">
      <article className="panel p-6 sm:p-8"><p className="eyebrow">Allocation</p><h2 className="mt-2 text-2xl font-bold">Spread across four places</h2><div className="mx-auto mt-8 grid aspect-square max-w-[270px] place-items-center rounded-full" style={{ background: allocation }} role="img" aria-label={`Allocation: ${holdings.map(item => `${item.name} ${item.allocation}%`).join(', ')}`}><div className="grid h-[58%] w-[58%] place-items-center rounded-full bg-[#fffefa] text-center"><div><p className="text-xs font-bold uppercase tracking-[.12em] text-[#535d58]">Total</p><p className="mt-1 text-2xl font-bold">£{(holdingsTotal / 1000).toFixed(1)}k</p></div></div></div><div className="mt-8 grid grid-cols-2 gap-3">{holdings.map(item => <div key={item.name} className="rounded-2xl bg-white/60 p-3"><div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }}/><p className="text-xs font-semibold text-[#535d58]">{item.name}</p></div><p className="mt-2 font-bold">{item.allocation}%</p></div>)}</div></article>
      <article className="panel p-6 sm:p-8"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><p className="eyebrow">Holdings</p><h2 className="mt-2 text-2xl font-bold">Illustrative movement</h2></div><div className="flex flex-wrap gap-2" role="group" aria-label="Holding movement filter">{(['All','Rising','Steady','Cooling'] as const).map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)} className={`rounded-full px-3 py-2 text-xs font-bold ${filter === item ? 'bg-[#29483f] text-white' : 'border border-[#d8d8cf] bg-white text-[#535d58]'}`}>{item}</button>)}</div></div><div className="mt-6 overflow-hidden rounded-2xl border border-[#e3e2da]">{visible.length ? visible.map(item => <div key={item.name} className="grid grid-cols-[1fr_auto] gap-3 border-b border-[#ebeae3] bg-white/55 p-4 last:border-0 sm:grid-cols-[1fr_110px_90px]"><div><p className="font-bold">{item.name}</p><p className="mt-1 text-xs text-[#535d58]">{item.allocation}% allocation<span className="sm:hidden"> · {money.format(item.value)}</span></p></div><p className="hidden self-center text-sm font-semibold sm:block">{money.format(item.value)}</p><span className={`self-center justify-self-end rounded-full px-2.5 py-1 text-xs font-bold ${item.change > 0 ? 'bg-[#e4eee8] text-[#356150]' : item.change < 0 ? 'bg-[#f4dfd5] text-[#8a4c35]' : 'bg-[#ecebe5] text-[#535d58]'}`}>{item.change > 0 ? '+' : ''}{item.change.toFixed(1)}%</span></div>) : <div className="p-10 text-center"><Icon name="chart" className="mx-auto h-8 w-8 text-[#97a19c]"/><p className="mt-3 font-bold">Nothing in this view</p><p className="mt-2 text-sm text-[#535d58]">Choose a different movement filter.</p></div>}</div><div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl bg-[#e4eee8] p-5"><p className="text-xs font-bold uppercase tracking-[.12em] text-[#535d58]">Monthly contribution</p><p className="mt-3 text-2xl font-bold">{money.format(monthlyContribution)}</p><p className="mt-2 text-sm text-[#4f5f58]">Illustrative recurring amount</p></div><div className="rounded-2xl bg-[#f1e6d7] p-5"><p className="text-xs font-bold uppercase tracking-[.12em] text-[#64564b]">Next review</p><p className="mt-3 text-2xl font-bold">{shortDate(addDays(today, 21))}</p><p className="mt-2 text-sm text-[#64564b]">A reminder, not a recommendation</p></div></div></article>
    </div>
    <aside className="mt-4 rounded-[1.5rem] border border-[#d8d8cf] bg-white/50 p-5 text-sm leading-6 text-[#535d58]"><strong className="text-[#29342f]">About this page:</strong> every value, movement and holding is fictional. Luma Ledger does not provide investment advice, pricing or account connectivity.</aside>
  </section>;
}
