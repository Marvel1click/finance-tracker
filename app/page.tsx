
'use client';

import DashboardOverview from '../components/dashboard/DashboardOverview';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">Financial Dashboard</h1>
          <p className="text-gray-300 mt-2 text-sm sm:text-base">Track your finances, manage budgets, and analyze investments</p>
        </div>
        <DashboardOverview />
      </main>
    </div>
  );
}
