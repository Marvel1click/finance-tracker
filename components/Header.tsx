
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/') setActiveTab('dashboard');
    else if (pathname === '/budget') setActiveTab('budget');
    else if (pathname === '/portfolio') setActiveTab('portfolio');
    else if (pathname === '/analytics') setActiveTab('analytics');
  }, [pathname]);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', href: '/', icon: 'ri-dashboard-line' },
    { id: 'budget', label: 'Budget Tracker', href: '/budget', icon: 'ri-pie-chart-line' },
    { id: 'portfolio', label: 'Portfolio', href: '/portfolio', icon: 'ri-line-chart-line' },
    { id: 'analytics', label: 'Analytics', href: '/analytics', icon: 'ri-brain-line' },
  ];

  const handleNavClick = (itemId: string) => {
    setActiveTab(itemId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-gray-900 shadow-lg border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3 flex-shrink-0">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-blue-600 rounded-lg">
                <i className="ri-funds-line text-white text-lg sm:text-2xl"></i>
              </div>
              <span className="text-lg sm:text-xl font-bold text-white">FinanceTracker</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1 flex-1 justify-center max-w-2xl">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center space-x-2 px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
                onClick={() => handleNavClick(item.id)}
              >
                <i className={`${item.icon} text-lg`}></i>
                <span className="hidden xl:inline">{item.label}</span>
                <span className="xl:hidden">{item.label.split(' ')[0]}</span>
              </Link>
            ))}
          </nav>
          
          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-4 flex-shrink-0">
            <button className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors cursor-pointer">
              <i className="ri-search-line text-gray-300 text-base lg:text-lg"></i>
            </button>
            <button className="w-8 h-8 lg:w-10 lg:h-10 flex items-center justify-center rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors cursor-pointer relative">
              <i className="ri-notification-line text-gray-300 text-base lg:text-lg"></i>
              <span className="absolute -top-1 -right-1 w-2 h-2 lg:w-3 lg:h-3 bg-red-500 rounded-full"></span>
            </button>
            <div className="hidden lg:flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-medium text-white">John Doe</p>
                <p className="text-xs text-gray-400">Premium Member</p>
              </div>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transition-all cursor-pointer">
                <i className="ri-user-line text-lg"></i>
              </button>
            </div>
            <button className="lg:hidden w-8 h-8 flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <i className="ri-user-line text-base"></i>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors cursor-pointer"
          >
            <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-gray-300 text-lg transition-transform duration-200`}></i>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'max-h-96 opacity-100 mt-4' 
            : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <nav className="bg-gray-800 rounded-lg p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
                onClick={() => handleNavClick(item.id)}
              >
                <i className={`${item.icon} text-lg`}></i>
                <span>{item.label}</span>
              </Link>
            ))}
            
            {/* Mobile Actions */}
            <div className="md:hidden pt-4 border-t border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                    <i className="ri-user-line text-lg"></i>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">John Doe</p>
                    <p className="text-xs text-gray-400">Premium Member</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors">
                    <i className="ri-search-line text-gray-300 text-base"></i>
                  </button>
                  <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-700 hover:bg-gray-600 transition-colors relative">
                    <i className="ri-notification-line text-gray-300 text-base"></i>
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  </button>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
