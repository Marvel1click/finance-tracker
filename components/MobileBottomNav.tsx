'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function MobileBottomNav() {
  const pathname = usePathname();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', href: '/', icon: 'ri-dashboard-line' },
    { id: 'budget', label: 'Budget', href: '/budget', icon: 'ri-pie-chart-line' },
    { id: 'portfolio', label: 'Portfolio', href: '/portfolio', icon: 'ri-line-chart-line' },
    { id: 'analytics', label: 'Analytics', href: '/analytics', icon: 'ri-brain-line' },
  ];

  const getActiveTab = () => {
    if (pathname === '/') return 'dashboard';
    if (pathname === '/budget') return 'budget';
    if (pathname === '/portfolio') return 'portfolio';
    if (pathname === '/analytics') return 'analytics';
    return 'dashboard';
  };

  const activeTab = getActiveTab();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#05070a]/90 shadow-[0_-14px_40px_rgba(0,0,0,0.35)] backdrop-blur-2xl lg:hidden">
      <div className="grid h-16 grid-cols-4 px-1">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={`m-1 flex flex-col items-center justify-center gap-1 rounded-2xl text-[11px] font-semibold transition-all ${
              activeTab === item.id
                ? 'bg-blue-500/15 text-white ring-1 ring-blue-400/25'
                : 'text-slate-500 hover:bg-white/[0.05] hover:text-slate-200'
            }`}
          >
            <i className={`${item.icon} text-lg`}></i>
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
