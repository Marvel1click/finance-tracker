'use client';

import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import LazyLoad from '../LazyLoad';
import Skeleton from '../Skeleton';

const balanceData = [
  { month: 'Jan', balance: 12500, savings: 2100, spending: 5600 },
  { month: 'Feb', balance: 13200, savings: 2300, spending: 5400 },
  { month: 'Mar', balance: 12800, savings: 2200, spending: 5900 },
  { month: 'Apr', balance: 14100, savings: 2700, spending: 5200 },
  { month: 'May', balance: 15300, savings: 3000, spending: 5000 },
  { month: 'Jun', balance: 16800, savings: 3200, spending: 4800 },
];

const expenseData = [
  { category: 'Housing', amount: 2800, color: '#2f73ff' },
  { category: 'Food', amount: 1200, color: '#66d978' },
  { category: 'Transport', amount: 600, color: '#f5ad3d' },
  { category: 'Lifestyle', amount: 400, color: '#9d7cff' },
  { category: 'Utilities', amount: 300, color: '#38bdf8' },
  { category: 'Other', amount: 500, color: '#64748b' },
];

const transactions = [
  { type: 'income', description: 'Salary Payment', amount: 8500, date: 'Jun 15', category: 'Income', merchant: 'Acme Co.' },
  { type: 'expense', description: 'Monthly Rent', amount: -2800, date: 'Jun 14', category: 'Housing', merchant: 'Cedar House' },
  { type: 'expense', description: 'Grocery Shopping', amount: -320, date: 'Jun 13', category: 'Food', merchant: 'Whole Foods' },
  { type: 'expense', description: 'Fuel Refill', amount: -65, date: 'Jun 12', category: 'Transport', merchant: 'Shell' },
  { type: 'income', description: 'Freelance Project', amount: 1200, date: 'Jun 10', category: 'Income', merchant: 'Northstar Studio' },
];

const budgetHealth = [
  { category: 'Housing', used: 93, remaining: '$200 left' },
  { category: 'Food', used: 80, remaining: '$300 left' },
  { category: 'Transport', used: 75, remaining: '$200 left' },
  { category: 'Lifestyle', used: 68, remaining: '$100 left' },
];

const metrics = [
  {
    label: 'Total Balance',
    value: '$16,800',
    delta: '+12.5%',
    helper: 'from last month',
    icon: 'ri-wallet-3-line',
    tone: 'text-blue-300',
    bg: 'bg-blue-400/10',
  },
  {
    label: 'Monthly Income',
    value: '$8,500',
    delta: '+8.2%',
    helper: 'stable cash flow',
    icon: 'ri-arrow-up-circle-line',
    tone: 'text-emerald-300',
    bg: 'bg-emerald-400/10',
  },
  {
    label: 'Monthly Expenses',
    value: '$5,800',
    delta: '+3.1%',
    helper: 'within target range',
    icon: 'ri-arrow-down-circle-line',
    tone: 'text-amber-300',
    bg: 'bg-amber-400/10',
  },
  {
    label: 'Monthly Savings',
    value: '$2,700',
    delta: '+18.7%',
    helper: '31.8% save rate',
    icon: 'ri-safe-2-line',
    tone: 'text-violet-300',
    bg: 'bg-violet-400/10',
  },
];

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export default function DashboardOverview() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.label} metric={metric} index={index} />
        ))}
      </div>

      <LazyLoad
        delay={150}
        fallback={
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="surface-panel rounded-3xl p-5">
              <Skeleton height="h-6" width="w-48" className="mb-4" />
              <Skeleton height="h-72" />
            </div>
            <div className="surface-panel rounded-3xl p-5">
              <Skeleton height="h-6" width="w-40" className="mb-4" />
              <Skeleton height="h-72" />
            </div>
          </div>
        }
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="surface-panel rounded-3xl p-5 sm:p-6">
            <PanelHeader
              title="Account Balance Trend"
              description="Balance, spending, and savings momentum across the last six months."
              action="View Report"
            />
            <div className="mt-6 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={balanceData} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="balanceGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="#2f73ff" stopOpacity={0.42} />
                      <stop offset="95%" stopColor="#2f73ff" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="savingsGradient" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="5%" stopColor="#66d978" stopOpacity={0.24} />
                      <stop offset="95%" stopColor="#66d978" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
                  <XAxis dataKey="month" stroke="#7f8a99" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="#7f8a99"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    formatter={(value: number | string, name: string) => [currency.format(Number(value)), name === 'balance' ? 'Balance' : 'Savings']}
                    contentStyle={{
                      backgroundColor: '#0d131b',
                      border: '1px solid rgba(255,255,255,0.14)',
                      borderRadius: '14px',
                      color: '#f8fafc',
                      boxShadow: '0 18px 45px rgba(0,0,0,0.34)',
                    }}
                    labelStyle={{ color: '#f8fafc' }}
                  />
                  <Area type="monotone" dataKey="balance" stroke="#2f73ff" strokeWidth={3} fill="url(#balanceGradient)" />
                  <Area type="monotone" dataKey="savings" stroke="#66d978" strokeWidth={2} fill="url(#savingsGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="surface-panel rounded-3xl p-5 sm:p-6">
            <PanelHeader
              title="Expense Breakdown"
              description="Category concentration and spend mix for the current month."
              action="Optimize"
            />
            <div className="mt-5 grid gap-4 sm:grid-cols-[220px_1fr] lg:grid-cols-1 xl:grid-cols-[220px_1fr]">
              <div className="h-[230px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expenseData}
                      cx="50%"
                      cy="50%"
                      innerRadius={58}
                      outerRadius={92}
                      paddingAngle={3}
                      dataKey="amount"
                      stroke="rgba(5,7,10,0.75)"
                      strokeWidth={3}
                    >
                      {expenseData.map((entry) => (
                        <Cell key={entry.category} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number | string) => [currency.format(Number(value)), 'Amount']}
                      contentStyle={{
                        backgroundColor: '#0d131b',
                        border: '1px solid rgba(255,255,255,0.14)',
                        borderRadius: '14px',
                        color: '#f8fafc',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 self-center">
                {expenseData.map((item) => (
                  <div key={item.category} className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.035] px-3 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="h-2.5 w-2.5 flex-shrink-0 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="truncate text-sm font-medium text-slate-300">{item.category}</span>
                    </div>
                    <span className="text-sm font-semibold text-white">{currency.format(item.amount)}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </LazyLoad>

      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="surface-panel rounded-3xl p-5 sm:p-6">
          <PanelHeader
            title="Budget Health"
            description="Progress by category with clear remaining-budget signals."
            action="Set Alert"
          />
          <div className="mt-6 space-y-4">
            {budgetHealth.map((item) => (
              <div key={item.category} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-white">{item.category}</p>
                    <p className="text-sm text-slate-500">{item.remaining}</p>
                  </div>
                  <span className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1 text-sm font-semibold text-slate-200">
                    {item.used}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className={`h-full rounded-full ${item.used > 90 ? 'bg-amber-300' : 'bg-emerald-300'}`}
                    style={{ width: `${item.used}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="surface-panel rounded-3xl p-5 sm:p-6">
          <PanelHeader
            title="Recent Transactions"
            description="A clearer audit trail with merchant, category, and cash-flow direction."
            action="View All"
          />
          <div className="mt-6 space-y-3">
            {transactions.map((transaction) => (
              <div
                key={`${transaction.description}-${transaction.date}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-3 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl ${
                      transaction.type === 'income' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-slate-400/10 text-slate-300'
                    }`}
                  >
                    <i className={`${transaction.type === 'income' ? 'ri-arrow-up-line' : 'ri-arrow-down-line'} text-xl`} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white sm:text-base">{transaction.description}</p>
                    <p className="truncate text-xs text-slate-500 sm:text-sm">
                      {transaction.merchant} / {transaction.category} / {transaction.date}
                    </p>
                  </div>
                </div>
                <p className={`flex-shrink-0 text-sm font-semibold sm:text-base ${transaction.type === 'income' ? 'text-emerald-300' : 'text-slate-200'}`}>
                  {transaction.type === 'income' ? '+' : '-'}{currency.format(Math.abs(transaction.amount))}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="surface-panel rounded-3xl p-5 sm:p-6">
        <PanelHeader
          title="Spending vs Savings"
          description="A quick comparison showing the app's business outcome: more of each month retained."
          action="Forecast"
        />
        <div className="mt-6 h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={balanceData} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="month" stroke="#7f8a99" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis
                stroke="#7f8a99"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip
                formatter={(value: number | string, name: string) => [currency.format(Number(value)), name === 'spending' ? 'Spending' : 'Savings']}
                contentStyle={{
                  backgroundColor: '#0d131b',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: '14px',
                  color: '#f8fafc',
                }}
              />
              <Bar dataKey="spending" fill="#64748b" radius={[8, 8, 0, 0]} />
              <Bar dataKey="savings" fill="#66d978" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}

function MetricCard({ metric, index }: { metric: (typeof metrics)[number]; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="metric-card"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-400">{metric.label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-white">{metric.value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${metric.bg} ${metric.tone}`}>
          <i className={`${metric.icon} text-2xl`} />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-emerald-300">{metric.delta}</span>
        <span className="text-xs text-slate-500">{metric.helper}</span>
      </div>
    </motion.article>
  );
}

function PanelHeader({ title, description, action }: { title: string; description: string; action: string }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-400">{description}</p>
      </div>
      <button
        type="button"
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.045] px-3 py-2 text-xs font-semibold text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.075] hover:text-white"
      >
        <span>{action}</span>
        <i className="ri-arrow-right-up-line text-sm" />
      </button>
    </div>
  );
}
