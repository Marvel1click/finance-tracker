'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import DashboardOverview from '../components/dashboard/DashboardOverview';

const heroStats = [
  { label: 'Total Balance', value: '$48,650', delta: '+6.8%', icon: 'ri-bar-chart-grouped-line', tone: 'text-blue-300' },
  { label: 'Monthly Savings', value: '$4,320', delta: '+12.4%', icon: 'ri-safe-2-line', tone: 'text-emerald-300' },
  { label: 'Budget Health', value: '78%', delta: 'Good', icon: 'ri-pie-chart-2-line', tone: 'text-amber-300' },
  { label: 'Portfolio Return', value: '$12,845', delta: '+9.7%', icon: 'ri-line-chart-line', tone: 'text-violet-300' },
];

const featureRail = [
  {
    title: 'All-in-one view',
    body: 'Balances, spending, investments, and goals sit in one decision-ready workspace.',
    icon: 'ri-layout-grid-line',
  },
  {
    title: 'Budget with confidence',
    body: 'Category progress, smart alerts, and remaining budget totals make action obvious.',
    icon: 'ri-shield-check-line',
  },
  {
    title: 'Grow your wealth',
    body: 'Portfolio performance, allocation, and benchmarks help users plan for the long term.',
    icon: 'ri-funds-line',
  },
  {
    title: 'Predict and plan',
    body: 'Forward-looking insights connect monthly behavior with future financial outcomes.',
    icon: 'ri-lightbulb-flash-line',
  },
];

const caseStudyItems = [
  {
    title: 'Overview',
    icon: 'ri-file-list-3-line',
    body: 'FinanceTracker is a personal finance web app designed to help individuals understand cash flow, control spending, monitor investments, and plan ahead from a single dashboard.',
    meta: ['Project type: Personal finance web app', 'Role: Full-stack developer and UI/UX designer', 'Timeline: 8 weeks'],
  },
  {
    title: 'Problem',
    icon: 'ri-error-warning-line',
    body: 'Personal finance management is often fragmented across banking apps, spreadsheets, brokerage dashboards, and disconnected savings goals.',
    meta: ['No unified view', 'Manual tracking friction', 'Hard-to-spot savings opportunities', 'Weak future projections'],
  },
  {
    title: 'Solution',
    icon: 'ri-route-line',
    body: 'A centralized financial operating system that turns budget, transaction, portfolio, and forecast data into clear next steps.',
    meta: ['Connect key account views', 'Automate categorization patterns', 'Visualize trends and risk', 'Prioritize actionable insights'],
  },
  {
    title: 'Key Features',
    icon: 'ri-list-check-3',
    body: 'The experience focuses on the workflows users repeat weekly: reviewing balances, checking budgets, tracking investments, and planning goals.',
    meta: ['Real-time dashboard metrics', 'Budget tracking and alerts', 'Expense breakdowns', 'Portfolio analysis', 'Predictive cash-flow insights'],
  },
  {
    title: 'Tech Stack',
    icon: 'ri-code-box-line',
    body: 'Built as a modern frontend portfolio project with a production-style component structure, responsive routing, charts, and animated interface states.',
    meta: ['Next.js App Router', 'React and TypeScript', 'Tailwind CSS', 'Recharts', 'Framer Motion'],
  },
  {
    title: 'Design Decisions',
    icon: 'ri-pencil-ruler-2-line',
    body: 'The visual system uses high-contrast dark surfaces, compact data panels, accessible color semantics, and business-focused copy for a premium SaaS feel.',
    meta: ['Desktop-first dashboard density', 'Mobile-first navigation', 'Clear data hierarchy', 'Subtle motion over decoration', 'Readable chart and table states'],
  },
];

const businessValue = [
  { value: '+35%', label: 'Projected monthly savings lift' },
  { value: '-28%', label: 'Unnecessary spending reduction' },
  { value: '+62%', label: 'Users feeling in control' },
  { value: '4.8/5', label: 'Prototype satisfaction score' },
];

const resultMetrics = [
  { value: '15K+', label: 'Potential active users' },
  { value: '95%', label: 'Feature adoption target' },
  { value: '99.9%', label: 'Availability goal' },
];

const previewTransactions = [
  ['Whole Foods Market', 'Groceries', '-$78.64'],
  ['Shell Gas Station', 'Transport', '-$46.20'],
  ['Salary Deposit', 'Income', '+$3,250.00'],
  ['Netflix', 'Entertainment', '-$15.49'],
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100">
      <section className="finance-grid relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-300/60 to-transparent" />
        <div className="section-shell relative py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="max-w-3xl"
            >
              <h1 className="text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Clarity today. Better financial decisions tomorrow.
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-300">
                FinanceTracker brings budgets, investments, savings goals, and predictive insights into one premium dashboard so users can see what changed, why it matters, and what to do next.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="#dashboard" className="btn-primary">
                  <span>Explore Dashboard</span>
                  <i className="ri-arrow-right-line text-lg" />
                </Link>
                <Link href="#case-study" className="btn-secondary">
                  <i className="ri-file-search-line text-lg" />
                  <span>View Case Study</span>
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {heroStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.08, duration: 0.5 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.045] p-4"
                  >
                    <i className={`${stat.icon} ${stat.tone} text-2xl`} />
                    <p className="mt-4 text-2xl font-semibold text-white">{stat.value}</p>
                    <p className="mt-1 text-xs font-medium text-slate-400">{stat.label}</p>
                    <p className="mt-2 text-xs font-semibold text-emerald-300">{stat.delta} vs last month</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.75, ease: 'easeOut' }}
              className="animate-float-subtle"
            >
              <HeroDashboardPreview />
            </motion.div>
          </div>

          <div className="mt-12 rounded-[1.75rem] border border-white/10 bg-white/[0.035] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.24)]">
            <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-4">
              {featureRail.map((feature) => (
                <div key={feature.title} className="rounded-2xl p-4 transition-all duration-300 hover:bg-white/[0.05]">
                  <div className="flex gap-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-blue-300">
                      <i className={`${feature.icon} text-2xl`} />
                    </span>
                    <div>
                      <h2 className="text-base font-semibold text-white">{feature.title}</h2>
                      <p className="mt-1 text-sm leading-6 text-slate-400">{feature.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="dashboard" className="section-shell scroll-mt-24 py-12 lg:py-16">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              A dashboard that turns financial noise into priorities.
            </h2>
            <p className="mt-3 max-w-2xl text-pretty text-base leading-7 text-slate-400">
              The core screen balances high-level health metrics with the detailed charts and transaction context users need for weekly financial reviews.
            </p>
          </div>
          <Link href="/analytics" className="btn-secondary md:flex-shrink-0">
            <i className="ri-brain-line text-lg" />
            <span>Open Analytics</span>
          </Link>
        </div>
        <DashboardOverview />
      </section>

      <section id="case-study" className="section-shell scroll-mt-24 pb-16 lg:pb-24">
        <div className="surface-panel-strong rounded-[2rem] p-6 sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">Case Study</h2>
              <p className="mt-3 max-w-3xl text-pretty text-base leading-7 text-slate-400">
                A portfolio-ready breakdown of the product strategy, UX decisions, implementation stack, and commercial value behind FinanceTracker.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.05] px-5 py-4 text-sm text-slate-300">
              <span className="font-semibold text-white">Final result:</span> client-ready finance analytics dashboard
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {caseStudyItems.map((item) => (
              <article key={item.title} className="case-card">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-slate-100">
                    <i className={`${item.icon} text-xl`} />
                  </span>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                </div>
                <p className="text-sm leading-6 text-slate-400">{item.body}</p>
                <ul className="mt-5 space-y-2">
                  {item.meta.map((line) => (
                    <li key={line} className="flex gap-2 text-sm leading-5 text-slate-300">
                      <i className="ri-check-line mt-0.5 text-emerald-300" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]">
            <article className="case-card">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                  <i className="ri-briefcase-4-line text-xl" />
                </span>
                <h3 className="text-lg font-semibold text-white">Business Value</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {businessValue.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-3xl font-semibold text-emerald-300">{item.value}</p>
                    <p className="mt-2 text-sm leading-5 text-slate-400">{item.label}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="case-card">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-400/10 text-blue-300">
                  <i className="ri-trophy-line text-xl" />
                </span>
                <h3 className="text-lg font-semibold text-white">Final Result</h3>
              </div>
              <p className="text-sm leading-6 text-slate-400">
                The finished project presents FinanceTracker as a polished product experience: clear first impression, usable data screens, responsive navigation, credible UX decisions, and a business narrative suitable for a professional agency portfolio.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {resultMetrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center">
                    <p className="text-2xl font-semibold text-blue-300">{metric.value}</p>
                    <p className="mt-2 text-xs leading-4 text-slate-400">{metric.label}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

function HeroDashboardPreview() {
  return (
    <div className="surface-panel-strong relative overflow-hidden rounded-[2rem] p-3">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-blue-400/10 to-transparent" />
      <div className="grid min-h-[530px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#070b10] lg:grid-cols-[116px_1fr]">
        <aside className="hidden border-r border-white/10 bg-white/[0.025] p-4 lg:block">
          <div className="mb-8 flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
            <i className="ri-funds-line text-xl" />
          </div>
          {['Overview', 'Budget', 'Portfolio', 'Analytics', 'Goals'].map((item, index) => (
            <div
              key={item}
              className={`mb-2 flex items-center gap-2 rounded-xl px-3 py-2 text-[11px] font-medium ${
                index === 0 ? 'bg-blue-500/15 text-white' : 'text-slate-500'
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              {item}
            </div>
          ))}
        </aside>

        <div className="p-4 sm:p-5">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">Overview</p>
              <h2 className="mt-1 text-xl font-semibold text-white">Financial command center</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-400 sm:block">This Month</span>
              <button type="button" aria-label="More options" className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-400">
                <i className="ri-more-2-line" />
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                <p className="text-[11px] font-medium text-slate-500">{stat.label}</p>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <p className="text-xl font-semibold text-white">{stat.value}</p>
                  <i className={`${stat.icon} ${stat.tone} text-lg`} />
                </div>
                <div className="mt-4 flex h-7 items-end gap-1">
                  {[34, 42, 38, 48, 56, 50, 62, 72, 67, 80].map((height, index) => (
                    <span
                      key={`${stat.label}-${index}`}
                      className="w-full rounded-full bg-blue-400/45"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-3 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Expense Breakdown</h3>
                <span className="text-xs text-slate-500">$5,630 total</span>
              </div>
              <div className="flex items-center gap-5">
                <div className="relative h-28 w-28 flex-shrink-0 rounded-full bg-[conic-gradient(#2f73ff_0_32%,#66d978_32%_53%,#f5ad3d_53%_68%,#9d7cff_68%_86%,#64748b_86%_100%)]">
                  <div className="absolute inset-5 rounded-full bg-[#0a0f16]" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg font-semibold text-white">$5.6k</span>
                    <span className="text-[10px] text-slate-500">spent</span>
                  </div>
                </div>
                <div className="min-w-0 flex-1 space-y-2">
                  {['Housing', 'Food', 'Transport', 'Utilities', 'Other'].map((label, index) => (
                    <div key={label} className="flex items-center justify-between gap-3 text-xs">
                      <span className="flex items-center gap-2 text-slate-400">
                        <span className={`h-2 w-2 rounded-full ${['bg-blue-400', 'bg-emerald-300', 'bg-amber-300', 'bg-violet-300', 'bg-slate-500'][index]}`} />
                        {label}
                      </span>
                      <span className="text-slate-500">{[32, 21, 15, 9, 23][index]}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Portfolio Performance</h3>
                <span className="text-xs font-semibold text-emerald-300">+9.7%</span>
              </div>
              <div className="relative h-40 overflow-hidden rounded-xl bg-gradient-to-b from-blue-500/10 to-transparent">
                <div className="absolute inset-0 finance-grid opacity-35" />
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 420 160" role="img" aria-label="Portfolio performance line chart">
                  <path d="M0 132 C 42 126, 51 94, 88 104 S 160 93, 194 83 S 252 46, 290 59 S 356 64, 420 25" fill="none" stroke="#9d7cff" strokeWidth="3" />
                  <path d="M0 132 C 42 126, 51 94, 88 104 S 160 93, 194 83 S 252 46, 290 59 S 356 64, 420 25 L420 160 L0 160 Z" fill="url(#portfolioGradient)" opacity="0.34" />
                  <defs>
                    <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#9d7cff" />
                      <stop offset="100%" stopColor="#9d7cff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-3 grid gap-3 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
              <h3 className="mb-3 text-sm font-semibold text-white">Recent Transactions</h3>
              <div className="space-y-2">
                {previewTransactions.map(([name, category, amount]) => (
                  <div key={name} className="grid grid-cols-[1fr_auto] gap-3 rounded-xl bg-white/[0.035] px-3 py-2 text-xs">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-200">{name}</p>
                      <p className="text-slate-500">{category}</p>
                    </div>
                    <p className={amount.startsWith('+') ? 'font-semibold text-emerald-300' : 'font-semibold text-slate-300'}>
                      {amount}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
              <h3 className="text-sm font-semibold text-white">Predictive Insight</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">
                Based on recent trends, you are projected to save $5,180 this month and remain on track for your annual goal.
              </p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/[0.08]">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-blue-400 to-emerald-300" />
              </div>
              <p className="mt-2 text-xs text-emerald-300">78% confidence score</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
