'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', href: '/', icon: 'ri-dashboard-line' },
  { id: 'budget', label: 'Budget', href: '/budget', icon: 'ri-pie-chart-line' },
  { id: 'portfolio', label: 'Portfolio', href: '/portfolio', icon: 'ri-line-chart-line' },
  { id: 'analytics', label: 'Analytics', href: '/analytics', icon: 'ri-brain-line' },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#05070a]/82 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
      <div className="section-shell">
        <div className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-3"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <span className="relative flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-blue-300/20 bg-blue-500/15 text-blue-300 shadow-[0_16px_36px_rgba(47,115,255,0.18)]">
              <span className="absolute inset-x-2 top-2 h-px bg-blue-200/45" />
              <i className="ri-funds-line text-2xl transition-transform duration-300 group-hover:scale-110" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-base font-semibold tracking-[0.01em] text-white sm:text-lg">
                FinanceTracker
              </span>
              <span className="hidden text-xs font-medium text-slate-500 sm:block">Financial intelligence dashboard</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`nav-link ${isActive(item.href) ? 'nav-link-active' : ''}`}
              >
                <i className={`${item.icon} text-base`} />
                <span>{item.label}</span>
              </Link>
            ))}
            <Link href="/#case-study" className="nav-link">
              <i className="ri-file-list-3-line text-base" />
              <span>Case Study</span>
            </Link>
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            >
              <i className="ri-search-line text-lg" />
            </button>
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            >
              <i className="ri-notification-3-line text-lg" />
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_0_4px_rgba(245,173,61,0.16)]" />
            </button>
            <Link href="/#dashboard" className="btn-primary hidden h-10 px-4 py-0 text-xs xl:inline-flex">
              <span>Client Demo</span>
              <i className="ri-arrow-right-line text-base" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-200 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.09] md:hidden"
          >
            <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl`} />
          </button>
        </div>

        <div
          className={`grid transition-all duration-300 md:hidden ${
            isMobileMenuOpen ? 'grid-rows-[1fr] pb-4 opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <nav className="overflow-hidden">
            <div className="space-y-2 rounded-2xl border border-white/10 bg-[#0d131b]/95 p-2 shadow-[0_24px_70px_rgba(0,0,0,0.35)]">
              {navItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all ${
                    isActive(item.href)
                      ? 'bg-blue-500/15 text-white ring-1 ring-blue-400/25'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <i className={`${item.icon} text-lg`} />
                  <span>{item.label}</span>
                </Link>
              ))}
              <Link
                href="/#case-study"
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-300 transition-all hover:bg-white/[0.06] hover:text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className="ri-file-list-3-line text-lg" />
                <span>Case Study</span>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
