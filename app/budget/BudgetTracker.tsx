
'use client';

import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const budgetData = [
  { category: 'Housing', budgeted: 3000, spent: 2800, remaining: 200 },
  { category: 'Food', budgeted: 1500, spent: 1200, remaining: 300 },
  { category: 'Transportation', budgeted: 800, spent: 600, remaining: 200 },
  { category: 'Entertainment', budgeted: 500, spent: 400, remaining: 100 },
  { category: 'Utilities', budgeted: 400, spent: 300, remaining: 100 },
  { category: 'Healthcare', budgeted: 300, spent: 180, remaining: 120 },
];

export default function BudgetTracker() {
  const [showAddBudget, setShowAddBudget] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Housing');

  const totalBudgeted = budgetData.reduce((sum, item) => sum + item.budgeted, 0);
  const totalSpent = budgetData.reduce((sum, item) => sum + item.spent, 0);
  const totalRemaining = totalBudgeted - totalSpent;

  const getProgressColor = (spent: number, budgeted: number) => {
    const percentage = (spent / budgeted) * 100;
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const handleAddBudget = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setShowAddBudget(false);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Budget Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-gray-300">Total Budgeted</p>
              <p className="text-xl sm:text-2xl font-bold text-white">${totalBudgeted.toLocaleString()}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-blue-100 rounded-full flex-shrink-0">
              <i className="ri-wallet-line text-blue-600 text-lg sm:text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-gray-300">Total Spent</p>
              <p className="text-xl sm:text-2xl font-bold text-white">${totalSpent.toLocaleString()}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-red-100 rounded-full flex-shrink-0">
              <i className="ri-money-dollar-circle-line text-red-600 text-lg sm:text-xl"></i>
            </div>
          </div>
        </div>

        <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs sm:text-sm text-gray-300">Remaining</p>
              <p className="text-xl sm:text-2xl font-bold text-white">${totalRemaining.toLocaleString()}</p>
            </div>
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-green-100 rounded-full flex-shrink-0">
              <i className="ri-save-line text-green-600 text-lg sm:text-xl"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Budget vs Spending Chart */}
      <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-3">
          <h3 className="text-base sm:text-lg font-semibold text-white">Budget vs Spending</h3>
          <button 
            onClick={() => setShowAddBudget(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap text-sm"
          >
            Add Budget
          </button>
        </div>
        <ResponsiveContainer width="100%" height={250} className="sm:!h-[300px]">
          <BarChart data={budgetData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis 
              dataKey="category" 
              tick={{ fill: '#9CA3AF', fontSize: 12 }} 
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              tick={{ fill: '#9CA3AF', fontSize: 12 }} 
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151', 
                borderRadius: '6px',
                color: '#F9FAFB',
                fontSize: '14px'
              }} 
            />
            <Bar dataKey="budgeted" fill="#6B7280" name="Budgeted" radius={[2, 2, 0, 0]} />
            <Bar dataKey="spent" fill="#3B82F6" name="Spent" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category Breakdown */}
      <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-sm border border-gray-700">
        <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Category Breakdown</h3>
        <div className="space-y-3 sm:space-y-4">
          {budgetData.map((item, index) => {
            const percentage = (item.spent / item.budgeted) * 100;
            return (
              <div key={index} className="p-3 sm:p-4 bg-gray-700 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3 min-w-0 flex-1">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-blue-100 rounded-full flex-shrink-0">
                      <i className={`${
                        item.category === 'Housing' ? 'ri-home-line' :
                        item.category === 'Food' ? 'ri-restaurant-line' :
                        item.category === 'Transportation' ? 'ri-car-line' :
                        item.category === 'Entertainment' ? 'ri-movie-line' :
                        item.category === 'Utilities' ? 'ri-flashlight-line' :
                        'ri-heart-pulse-line'
                      } text-blue-600 text-sm sm:text-lg`}></i>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-white text-sm sm:text-base">{item.category}</p>
                      <p className="text-xs sm:text-sm text-gray-300">${item.spent} of ${item.budgeted}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <p className="font-semibold text-white text-sm sm:text-base">${item.remaining} left</p>
                    <p className={`text-xs sm:text-sm ${percentage >= 90 ? 'text-red-400' : percentage >= 75 ? 'text-yellow-400' : 'text-green-400'}`}>
                      {percentage.toFixed(1)}% used
                    </p>
                  </div>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(item.spent, item.budgeted)}`}
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Budget Modal */}
      {showAddBudget && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 p-4 sm:p-6 rounded-lg shadow-xl max-w-md w-full border border-gray-700">
            <h3 className="text-base sm:text-lg font-semibold text-white mb-4">Add New Budget</h3>
            <form className="space-y-4" onSubmit={handleAddBudget}>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1">Category</label>
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 sm:p-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                >
                  <option value="Housing">Housing</option>
                  <option value="Food">Food</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Utilities">Utilities</option>
                  <option value="Healthcare">Healthcare</option>
                </select>
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-1">Budget Amount</label>
                <input 
                  type="number"
                  placeholder="Enter amount"
                  className="w-full p-2 sm:p-3 bg-gray-700 border border-gray-600 text-white placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowAddBudget(false)}
                  className="flex-1 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer whitespace-nowrap text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap text-sm"
                >
                  Add Budget
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
