
'use client';

import BudgetTracker from './BudgetTracker';

export default function BudgetPage() {
  return (
    <div className="min-h-screen bg-gray-900">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">Budget Tracker</h1>
          <p className="text-gray-300 mt-2 text-sm sm:text-base">Set budgets, track spending, and manage your financial goals</p>
        </div>
        <BudgetTracker />
      </main>
    </div>
  );
}
