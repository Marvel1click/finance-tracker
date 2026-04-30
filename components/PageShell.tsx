import type { ReactNode } from 'react';
import Link from 'next/link';

interface PageShellProps {
  title: string;
  description: string;
  icon: string;
  children: ReactNode;
  actionLabel?: string;
}

const routeHighlights = [
  { label: 'Live demo state', value: 'Interactive', icon: 'ri-cursor-line' },
  { label: 'Responsive UI', value: 'Mobile ready', icon: 'ri-smartphone-line' },
  { label: 'Portfolio value', value: 'Client-ready', icon: 'ri-award-line' },
];

export default function PageShell({ title, description, icon, children, actionLabel = 'Review Insights' }: PageShellProps) {
  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100">
      <section className="finance-grid border-b border-white/10">
        <div className="section-shell py-8 sm:py-10 lg:py-12">
          <div className="surface-panel-strong overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-500/15 text-blue-300">
                  <i className={`${icon} text-2xl`} />
                </div>
                <h1 className="max-w-3xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                  {title}
                </h1>
                <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-slate-300 sm:text-lg">
                  {description}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a href="#workspace" className="btn-primary">
                  <span>{actionLabel}</span>
                  <i className="ri-arrow-right-line text-base" />
                </a>
                <Link href="/#case-study" className="btn-secondary">
                  <i className="ri-file-search-line text-base" />
                  <span>Case Study</span>
                </Link>
              </div>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {routeHighlights.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-blue-300">
                      <i className={`${item.icon} text-lg`} />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">{item.label}</p>
                      <p className="mt-1 text-sm font-semibold text-white">{item.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="workspace" className="section-shell scroll-mt-24 py-8 lg:py-10">
        <div className="[&_.bg-blue-100]:bg-blue-400/10 [&_.bg-gray-700]:bg-white/[0.045] [&_.bg-gray-800]:bg-[#0d131b]/90 [&_.bg-green-100]:bg-emerald-400/10 [&_.bg-red-100]:bg-rose-400/10 [&_.border-gray-700]:border-white/10 [&_.rounded-lg]:rounded-2xl [&_.text-blue-600]:text-blue-300 [&_.text-green-600]:text-emerald-300 [&_.text-red-600]:text-rose-300 [&_button]:transition-all [&_button:hover]:-translate-y-0.5 [&_table]:min-w-[760px]">
          {children}
        </div>
      </section>
    </div>
  );
}
