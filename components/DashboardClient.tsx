'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Icon from './Icon';
import Modal from './Modal';
import { categoryPlans, holdingsTotal, money, moneyExact } from '@/lib/demoData';
import { greeting, longDate, shortDate } from '@/lib/dates';
import { cashFlow, summarise, upcomingBills, type Transaction } from '@/lib/ledger';
import { useGoals, useTransactions } from '@/hooks/useLedger';
import { useHour } from '@/hooks/useToday';

export default function DashboardClient() {
  const [range, setRange] = useState<3 | 5>(5);
  const { today, transactions, add } = useTransactions();
  const { goals } = useGoals();
  const hour = useHour();
  const totals = useMemo(() => summarise(transactions, today), [transactions, today]);
  const week = useMemo(() => summarise(transactions, today, 7), [transactions, today]);
  const flow = useMemo(() => cashFlow(today, totals), [today, totals]);
  const bills = useMemo(() => upcomingBills(today), [today]);
  const billsTotal = bills.reduce((total, bill) => total + bill.amount, 0);
  const change = totals.spent - flow[flow.length - 2].spending;
  const cards = [
    ['Income less spending', money.format(totals.left), 'Last 30 days', 'mint'],
    ['Spent', money.format(totals.spent), `${money.format(Math.abs(change))} ${change > 0 ? 'more' : 'less'} than ${flow[flow.length - 2].month}`, 'paper'],
    [totals.remaining < 0 ? 'Over the plan by' : 'Left in the plan', money.format(Math.abs(totals.remaining)), `Of ${money.format(totals.planned)} planned`, 'apricot'],
    ['Next bill', money.format(bills[0].amount), `${bills[0].name} · ${shortDate(bills[0].due)}`, 'paper'],
  ];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const closeModal = useCallback(() => { setModalOpen(false); setSaved(false); }, [setModalOpen, setSaved]);
  const filtered = useMemo(() => transactions.filter(item => (category === 'All' || item.category === category) && item.merchant.toLowerCase().includes(query.toLowerCase())), [transactions, category, query]);

  function addTransaction(formData: FormData) {
    const merchant = String(formData.get('merchant') ?? '').trim();
    const amount = Number(formData.get('amount'));
    const nextCategory = String(formData.get('category') ?? 'Everyday');
    if (!merchant || !Number.isFinite(amount) || amount <= 0) return;
    const item: Transaction = { id: `demo-${Date.now()}`, merchant, category: nextCategory, amount: -Math.round(amount * 100) / 100, date: today };
    add(item);
    setSaved(true);
  }

  return <div>
    <section className="shell pt-6 sm:pt-8">
      <div className="relative min-h-[470px] overflow-hidden rounded-[2rem] bg-[#18241f] text-white shadow-[0_30px_80px_rgba(25,45,38,.18)] lg:min-h-[520px]">
        <Image src="/images/luma-ledger-hero-2026.png" alt="" fill priority sizes="(min-width: 1440px) 1360px, 100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14211d] via-[#14211d]/90 to-[#14211d]/10" />
        <div className="relative z-10 grid gap-8 p-6 sm:p-10 lg:min-h-[520px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] lg:items-center lg:p-14">
        <div className="flex min-w-0 flex-col justify-between gap-8 lg:min-h-[408px]">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-[#e4eee8] backdrop-blur"><span className="h-2 w-2 rounded-full bg-[#e9aa73]" />Your weekly money reset</div>
          <div><p className="eyebrow !text-[#a9c4b8]">{greeting(hour)} · {longDate(today)} · sample data</p><h1 className="mt-4 max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-6xl">Make room for what matters.</h1><p className="mt-5 max-w-lg text-base leading-7 text-[#d1ddd7] sm:text-lg">A calmer way to review spending, prepare for bills and keep small goals moving, without connecting a real account.</p><div className="mt-7 flex flex-wrap gap-3"><button type="button" onClick={() => setModalOpen(true)} className="btn-primary !bg-[#f1e6d7] !text-[#203a33] hover:!bg-white"><Icon name="plus" className="h-4 w-4" />Add a transaction</button><Link href="/budget" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur hover:bg-white/15">Review spending plan <Icon name="arrow" className="h-4 w-4" /></Link></div></div>
        </div>
          <aside aria-labelledby="week-heading" className="rounded-[1.5rem] border border-white/15 bg-[#14211d]/85 p-5 backdrop-blur sm:p-7">
            <h2 id="week-heading" className="eyebrow !text-[#a9c4b8]">This week</h2>
            <dl className="mt-4 divide-y divide-white/10">
              {[
                ['Spent in the last 7 days', money.format(week.spent)],
                ['Bills due in the next 7 days', money.format(billsTotal)],
                [totals.remaining < 0 ? 'Over the 30 day plan by' : 'Left in the 30 day plan', money.format(Math.abs(totals.remaining))],
              ].map(([label, value]) => <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4"><dt className="text-sm text-[#d1ddd7]">{label}</dt><dd className="text-2xl font-bold">{value}</dd></div>)}
            </dl>
          </aside>
        </div>
      </div>
    </section>

    <section className="shell py-10 sm:py-14">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">The last 30 days at a glance</p><h2 className="mt-2 text-3xl font-bold tracking-[-.04em]">A clear view, before the details.</h2></div><label className="text-sm font-semibold text-[#56635d]">Chart range<select value={range} onChange={event => setRange(Number(event.target.value) === 3 ? 3 : 5)} className="ml-2 rounded-full border border-[#d4d4ca] bg-white px-3 py-2 text-sm"><option value={3}>Last 3 months</option><option value={5}>Last 5 months</option></select></label></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([label,value,note,tone]) => <article key={label} className={`panel p-5 ${tone === 'mint' ? '!bg-[#dfece4]' : tone === 'apricot' ? '!bg-[#f3dfcf]' : ''}`}><p className="text-sm font-semibold text-[#66706b]">{label}</p><p className="mt-5 text-3xl font-bold tracking-[-.04em]">{value}</p><p className="mt-2 text-xs font-semibold text-[#5f6a65]">{note}</p></article>)}</div>
      <div className="mt-4 grid gap-4 [&>*]:min-w-0 xl:grid-cols-[1.35fr_.65fr]">
        <article className="panel p-5 sm:p-7"><div className="flex items-start justify-between gap-3"><div><p className="eyebrow">Cash-flow rhythm</p><h3 className="mt-2 text-xl font-bold">Income, spending and what was left</h3></div><span className="rounded-full bg-[#e4eee8] px-3 py-1.5 text-xs font-bold text-[#36584d]">Illustrative</span></div><div className="mt-5 h-[285px]" aria-hidden="true"><ResponsiveContainer width="100%" height="100%"><AreaChart accessibilityLayer={false} data={flow.slice(-range)} margin={{ top: 8, right: 4, bottom: 0, left: -16 }}><defs><linearGradient id="spend" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#42655a" stopOpacity={.28}/><stop offset="100%" stopColor="#42655a" stopOpacity={.02}/></linearGradient></defs><CartesianGrid vertical={false} stroke="#e4e3db" strokeDasharray="4 4"/><XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: '#5f6a65', fontSize: 12 }}/><YAxis tickLine={false} axisLine={false} tick={{ fill: '#5f6a65', fontSize: 11 }} tickFormatter={value => `£${value / 1000}k`}/><Tooltip formatter={(value, name) => [money.format(Number(value)), name]} contentStyle={{ borderRadius: 14, borderColor: '#dddcd3', boxShadow: '0 16px 40px rgba(31,42,37,.12)' }}/><Area type="monotone" isAnimationActive={false} dataKey="income" stroke="#aebcb6" fill="transparent" strokeWidth={2}/><Area type="monotone" isAnimationActive={false} dataKey="spending" stroke="#42655a" fill="url(#spend)" strokeWidth={3}/><Area type="monotone" isAnimationActive={false} dataKey="left" stroke="#d88a3d" fill="transparent" strokeWidth={2}/></AreaChart></ResponsiveContainer></div><div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-[#66706b]"><span>● Income</span><span className="text-[#42655a]">● Spending</span><span className="text-[#9a5a1e]">● Left over</span></div>
          <details className="mt-4 text-sm"><summary className="min-h-6 cursor-pointer font-semibold text-[#42655a]">Show the figures as a table</summary>
            <table className="mt-3 w-full text-right text-xs sm:text-sm"><caption className="sr-only">Income, spending and amount left over for each period</caption><thead><tr><th scope="col" className="py-1 text-left">Period</th><th scope="col">Income</th><th scope="col">Spending</th><th scope="col">Left over</th></tr></thead><tbody>{flow.slice(-range).map(row => <tr key={row.month} className="border-t border-[#e4e3db]"><th scope="row" className="py-1.5 text-left font-semibold">{row.month}</th><td>{money.format(row.income)}</td><td>{money.format(row.spending)}</td><td>{money.format(row.left)}</td></tr>)}</tbody></table>
          </details>
        </article>
        <article className="panel p-5 sm:p-7"><p className="eyebrow">Planned next</p><h3 className="mt-2 text-xl font-bold">Bills on the horizon</h3><div className="mt-5 space-y-3">{bills.map(bill => <div key={bill.name} className="flex items-center justify-between rounded-2xl border border-[#e4e3db] bg-white/60 p-4"><div><p className="font-semibold">{bill.name}</p><p className="mt-1 text-xs text-[#5f6a65]">Due {shortDate(bill.due)}</p></div><p className="font-mono text-sm font-bold">{money.format(bill.amount)}</p></div>)}</div><Link href="/analytics" className="btn-secondary mt-5 w-full">Plan ahead <Icon name="arrow" className="h-4 w-4" /></Link></article>
      </div>
      <div className="mt-4 grid gap-4 [&>*]:min-w-0 xl:grid-cols-[1.1fr_.9fr]">
        <article className="panel min-w-0 p-5 sm:p-7"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><p className="eyebrow">Recent activity</p><h3 className="mt-2 text-xl font-bold">Your demo ledger</h3></div><button type="button" onClick={() => setModalOpen(true)} className="btn-secondary"><Icon name="plus" className="h-4 w-4" />Add transaction</button></div><div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_auto]"><label className="relative"><span className="sr-only">Search transactions</span><Icon name="search" className="absolute left-3.5 top-3.5 h-4 w-4 text-[#5f6a65]"/><input value={query} onChange={event => setQuery(event.target.value)} className="field !mt-0 pl-10" placeholder="Search merchant"/></label><select aria-label="Filter by category" value={category} onChange={event => setCategory(event.target.value)} className="field !mt-0 sm:w-40"><option>All</option>{['Income', ...categoryPlans.map(item => item.name)].map(item => <option key={item}>{item}</option>)}</select><button type="button" onClick={() => { setQuery(''); setCategory('All'); }} className="btn-secondary">Reset</button></div><p className="mt-4 text-xs text-[#5f6a65]" role="status">Showing {Math.min(6, filtered.length)} of {filtered.length} matching transactions</p><div className="mt-2 overflow-hidden rounded-2xl border border-[#e3e2da]">{filtered.length ? filtered.slice(0,6).map(item => <div key={item.id} className="grid grid-cols-[1fr_auto] gap-3 border-b border-[#eceae3] bg-white/55 p-4 last:border-0 sm:grid-cols-[1fr_120px_110px]"><div><p className="font-semibold">{item.merchant}</p><p className="mt-1 text-xs text-[#5f6a65]">{shortDate(item.date)}<span className="sm:hidden"> · {item.category}</span></p></div><p className="hidden self-center text-sm text-[#66706b] sm:block">{item.category}</p><p className={`self-center text-right font-mono text-sm font-bold ${item.amount > 0 ? 'text-[#36715d]' : ''}`}>{item.amount > 0 ? '+' : ''}{moneyExact.format(item.amount)}</p></div>) : <div className="p-10 text-center"><Icon name="receipt" className="mx-auto h-8 w-8 text-[#97a19c]"/><h4 className="mt-3 font-bold">No matching transactions</h4><p className="mt-2 text-sm text-[#5f6a65]">Try another search or reset the filters.</p></div>}</div></article>
        <div className="grid gap-4"><article className="panel p-5 sm:p-7"><p className="eyebrow">Goals in motion</p><div className="mt-4 space-y-5">{goals.map(goal => { const progress = Math.min(100, Math.round(goal.current / goal.target * 100)); return <div key={goal.id}><div className="flex justify-between gap-3"><div><p className="font-semibold">{goal.name}</p><p className="mt-1 text-xs text-[#5f6a65]">{money.format(goal.current)} of {money.format(goal.target)}</p></div><span className="text-sm font-bold text-[#42655a]">{progress}%</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e7e6df]"><div className="h-full rounded-full bg-[#42655a]" style={{ width: `${progress}%` }}/></div></div>})}</div><Link href="/analytics" className="btn-secondary mt-6 w-full">Open planning space <Icon name="arrow" className="h-4 w-4" /></Link></article><article className="rounded-[1.5rem] bg-[#29483f] p-6 text-white"><p className="eyebrow !text-[#a9c4b8]">Investment snapshot</p><p className="mt-5 text-3xl font-bold">{money.format(holdingsTotal)}</p><p className="mt-2 text-sm leading-6 text-[#c9d8d1]">A small illustrative view of long-term holdings. Not live market data or advice.</p><Link href="/portfolio" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#f3dfcf]">View allocation <Icon name="arrow" className="h-4 w-4" /></Link></article></div>
      </div>
    </section>
    <Modal open={modalOpen} onClose={closeModal} title={saved ? 'Transaction added' : 'Add a demo transaction'} description={saved ? 'It is kept in this browser only. Use Reset demo data in the footer to remove it.' : 'Use made up details. Nothing is sent anywhere; the entry stays in this browser.'}>{saved ? <div className="rounded-2xl bg-[#e4eee8] p-6 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#42655a] text-white"><Icon name="check" className="h-6 w-6"/></span><p className="mt-4 font-bold">Your illustrative ledger is updated.</p><button type="button" autoFocus onClick={closeModal} className="btn-primary mt-5">Done</button></div> : <form action={addTransaction} className="space-y-4"><label className="block text-sm font-semibold">Merchant or label<input name="merchant" required minLength={2} className="field" placeholder="e.g. Sunday market"/></label><div className="grid gap-4 sm:grid-cols-2"><label className="block text-sm font-semibold">Amount (£)<input name="amount" required min="0.01" step="0.01" type="number" className="field" placeholder="24.50"/></label><label className="block text-sm font-semibold">Category<select name="category" className="field">{categoryPlans.map(item => <option key={item.name}>{item.name}</option>)}</select></label></div><div className="flex justify-end gap-3 pt-2"><button type="button" onClick={closeModal} className="btn-secondary">Cancel</button><button type="submit" className="btn-primary">Add transaction</button></div></form>}</Modal>
  </div>;
}
