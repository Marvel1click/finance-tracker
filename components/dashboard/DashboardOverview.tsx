
'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import LazyLoad from '../LazyLoad';
import Skeleton from '../Skeleton';

const balanceData = [
  { month: 'Jan', balance: 12500 },
  { month: 'Feb', balance: 13200 },
  { month: 'Mar', balance: 12800 },
  { month: 'Apr', balance: 14100 },
  { month: 'May', balance: 15300 },
  { month: 'Jun', balance: 16800 },
];

const expenseData = [
  { category: 'Housing', amount: 2800, color: '#3B82F6' },
  { category: 'Food', amount: 1200, color: '#10B981' },
  { category: 'Transportation', amount: 600, color: '#F59E0B' },
  { category: 'Entertainment', amount: 400, color: '#EF4444' },
  { category: 'Utilities', amount: 300, color: '#8B5CF6' },
  { category: 'Other', amount: 500, color: '#6B7280' },
];

export default function DashboardOverview() {
  const totalBalance = 16800;
  const monthlyIncome = 8500;
  const monthlyExpenses = 5800;
  const savings = monthlyIncome - monthlyExpenses;

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-gray-300">Total Balance</p>
              <p className="text-xl sm:text-2xl font-bold text-white">${totalBalance.toLocaleString()}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-blue-600 rounded-full flex-shrink-0">
              <i className="ri-wallet-line text-white text-lg sm:text-xl"></i>
            </div>
          </div>
          <p className="text-xs text-green-400 mt-2">+12.5% from last month</p>
        </div>

        <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-gray-300">Monthly Income</p>
              <p className="text-xl sm:text-2xl font-bold text-white">${monthlyIncome.toLocaleString()}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-green-600 rounded-full flex-shrink-0">
              <i className="ri-arrow-up-line text-white text-lg sm:text-xl"></i>
            </div>
          </div>
          <p className="text-xs text-green-400 mt-2">+8.2% from last month</p>
        </div>

        <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-gray-300">Monthly Expenses</p>
              <p className="text-xl sm:text-2xl font-bold text-white">${monthlyExpenses.toLocaleString()}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-red-600 rounded-full flex-shrink-0">
              <i className="ri-arrow-down-line text-white text-lg sm:text-xl"></i>
            </div>
          </div>
          <p className="text-xs text-red-400 mt-2">+3.1% from last month</p>
        </div>

        <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-gray-300">Monthly Savings</p>
              <p className="text-xl sm:text-2xl font-bold text-white">${savings.toLocaleString()}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-purple-600 rounded-full flex-shrink-0">
              <i className="ri-safe-line text-white text-lg sm:text-xl"></i>
            </div>
          </div>
          <p className="text-xs text-green-400 mt-2">+18.7% from last month</p>
        </div>
      </div>

      {/* Charts */}
      <LazyLoad 
        delay={200} 
        fallback={
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
            <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
              <Skeleton height="h-6" width="w-48" className="mb-4" />
              <Skeleton height="h-48" className="sm:h-60" />
            </div>
            <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
              <Skeleton height="h-6" width="w-40" className="mb-4" />
              <Skeleton height="h-48" className="sm:h-60" />
            </div>
          </div>
        }
      >
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
          <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
            <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Account Balance Trend</h3>
            <ResponsiveContainer width="100%" height={200} className="sm:!h-[250px]">
              <LineChart data={balanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="month" 
                  stroke="#9CA3AF" 
                  fontSize={12}
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  stroke="#9CA3AF" 
                  fontSize={12}
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                />
                <Tooltip 
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Balance']} 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151', 
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                  labelStyle={{ color: '#F3F4F6' }}
                />
                <Line type="monotone" dataKey="balance" stroke="#3B82F6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
            <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Expense Breakdown</h3>
            <ResponsiveContainer width="100%" height={200} className="sm:!h-[250px]">
              <PieChart>
                <Pie
                  data={expenseData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="amount"
                  className="sm:!inner-radius-[60] sm:!outer-radius-[100]"
                >
                  {expenseData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`$${value}`, 'Amount']} 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151', 
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}
                  labelStyle={{ color: '#F3F4F6' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-2">
              {expenseData.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></div>
                  <span className="text-xs sm:text-sm text-gray-300 truncate">{item.category}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </LazyLoad>

      {/* Recent Transactions */}
      <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
        <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Recent Transactions</h3>
        <div className="space-y-3 sm:space-y-4">
          {[
            { type: 'income', description: 'Salary Payment', amount: 8500, date: '2024-01-15', category: 'Income' },
            { type: 'expense', description: 'Monthly Rent', amount: -2800, date: '2024-01-14', category: 'Housing' },
            { type: 'expense', description: 'Grocery Shopping', amount: -320, date: '2024-01-13', category: 'Food' },
            { type: 'expense', description: 'Gas Station', amount: -65, date: '2024-01-12', category: 'Transportation' },
            { type: 'income', description: 'Freelance Project', amount: 1200, date: '2024-01-10', category: 'Income' },
          ].map((transaction, index) => (
            <div key={index} className="flex items-center justify-between p-3 sm:p-4 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3 min-w-0 flex-1">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full flex-shrink-0 ${
                  transaction.type === 'income' ? 'bg-green-600' : 'bg-red-600'
                }`}>
                  <i className={`${
                    transaction.type === 'income' ? 'ri-arrow-up-line' : 'ri-arrow-down-line'
                  } text-white text-sm sm:text-lg`}></i>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-white text-sm sm:text-base truncate">{transaction.description}</p>
                  <p className="text-xs sm:text-sm text-gray-400 truncate">{transaction.category} • {transaction.date}</p>
                </div>
              </div>
              <p className={`font-semibold text-sm sm:text-base flex-shrink-0 ml-2 ${
                transaction.type === 'income' ? 'text-green-400' : 'text-red-400'
              }`}>
                {transaction.type === 'income' ? '+' : ''}${Math.abs(transaction.amount).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-center">
          <button className="px-4 py-2 text-sm text-blue-400 hover:text-blue-300 transition-colors">
            View All Transactions
          </button>
        </div>
      </div>
    </div>
  );
}
