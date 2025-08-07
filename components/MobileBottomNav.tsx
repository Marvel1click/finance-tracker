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
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-800 z-50">
      <div className="grid grid-cols-4 h-16">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={`flex flex-col items-center justify-center space-y-1 transition-colors ${
              activeTab === item.id
                ? 'text-blue-400 bg-gray-800'
                : 'text-gray-400 hover:text-gray-300'
            }`}
          >
            <i className={`${item.icon} text-xl`}></i>
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
