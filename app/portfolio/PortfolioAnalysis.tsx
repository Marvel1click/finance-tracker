
'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar } from 'recharts';

const portfolioData = [
  { date: '2024-01', value: 45000 },
  { date: '2024-02', value: 47200 },
  { date: '2024-03', value: 46800 },
  { date: '2024-04', value: 49500 },
  { date: '2024-05', value: 52300 },
  { date: '2024-06', value: 54800 },
];

const holdings = [
  { symbol: 'AAPL', name: 'Apple Inc.', shares: 50, price: 185.20, value: 9260, change: 2.15, allocation: 16.9 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', shares: 35, price: 410.50, value: 14367, change: -0.85, allocation: 26.2 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 25, price: 165.80, value: 4145, change: 1.75, allocation: 7.6 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', shares: 30, price: 183.25, value: 5497, change: 0.95, allocation: 10.0 },
  { symbol: 'TSLA', name: 'Tesla Inc.', shares: 40, price: 245.60, value: 9824, change: -3.20, allocation: 17.9 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', shares: 15, price: 750.40, value: 11256, change: 4.85, allocation: 20.5 },
];

const allocationData = [
  { name: 'Technology', value: 35.2, color: '#3B82F6' },
  { name: 'Healthcare', value: 18.7, color: '#10B981' },
  { name: 'Finance', value: 15.3, color: '#F59E0B' },
  { name: 'Consumer Goods', value: 12.8, color: '#EF4444' },
  { name: 'Energy', value: 8.5, color: '#8B5CF6' },
  { name: 'Real Estate', value: 9.5, color: '#6B7280' },
];

const performanceData = [
  { date: '2024-01', portfolio: 45000, sp500: 40000 },
  { date: '2024-02', portfolio: 47200, sp500: 42000 },
  { date: '2024-03', portfolio: 46800, sp500: 41000 },
  { date: '2024-04', portfolio: 49500, sp500: 44000 },
  { date: '2024-05', portfolio: 52300, sp500: 46000 },
  { date: '2024-06', portfolio: 54800, sp500: 48000 },
];

const assetAllocation = [
  { name: 'Stocks', value: 60 },
  { name: 'Bonds', value: 30 },
  { name: 'Cash', value: 10 },
];

const sectorData = [
  { name: 'Technology', value: 35.2 },
  { name: 'Healthcare', value: 18.7 },
  { name: 'Finance', value: 15.3 },
  { name: 'Consumer Goods', value: 12.8 },
  { name: 'Energy', value: 8.5 },
  { name: 'Real Estate', value: 9.5 },
];

const recentTransactions = [
  { type: 'BUY', symbol: 'AAPL', shares: 10, price: 150.0, total: 1500.0, date: '2024-01-01' },
  { type: 'SELL', symbol: 'MSFT', shares: 5, price: 200.0, total: 1000.0, date: '2024-01-15' },
];

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#6B7280'];

export default function PortfolioAnalysis() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('1M');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPosition, setNewPosition] = useState({
    symbol: '',
    shares: '',
    price: '',
  });

  const totalValue = holdings.reduce((sum, holding) => sum + holding.value, 0);
  const totalDayChange = holdings.reduce((sum, holding) => sum + (holding.value * holding.change / 100), 0);
  const totalDayChangePercent = totalValue > 0 ? (totalDayChange / totalValue) * 100 : 0;

  const timeframes = ['1M', '3M', '6M', '1Y', '2Y', '5Y'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewPosition(prev => ({ ...prev, [name]: value }));
  };

  const handleAddPosition = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd dispatch an action to add the position
    // For this demo, we'll just log it and close the modal
    console.log('Adding new position:', newPosition);
    setShowAddModal(false);
    setNewPosition({ symbol: '', shares: '', price: '' });
  };

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Portfolio Overview</h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">Total Value:</span>
              <span className="text-2xl font-bold text-white">${totalValue.toLocaleString()}</span>
              <span className="text-sm text-green-400">+${totalDayChange.toFixed(2)} (+{totalDayChangePercent.toFixed(2)}%)</span>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              Add Position
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 bg-gray-700 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-8 h-8 flex items-center justify-center">
                <i className="ri-arrow-up-line text-green-400 text-xl"></i>
              </div>
              <span className="text-sm text-gray-400">Today's Gain</span>
            </div>
            <p className="text-xl font-bold text-green-400">+${totalDayChange.toFixed(2)}</p>
            <p className="text-sm text-gray-400">+{totalDayChangePercent.toFixed(2)}%</p>
          </div>

          <div className="p-4 bg-gray-700 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-8 h-8 flex items-center justify-center">
                <i className="ri-calendar-line text-blue-400 text-xl"></i>
              </div>
              <span className="text-sm text-gray-400">Monthly Return</span>
            </div>
            <p className="text-xl font-bold text-blue-400">+8.2%</p>
            <p className="text-sm text-gray-400">vs S&P 500: +6.1%</p>
          </div>

          <div className="p-4 bg-gray-700 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-8 h-8 flex items-center justify-center">
                <i className="ri-shield-check-line text-purple-400 text-xl"></i>
              </div>
              <span className="text-sm text-gray-400">Risk Score</span>
            </div>
            <p className="text-xl font-bold text-purple-400">6.2</p>
            <p className="text-sm text-gray-400">Moderate</p>
          </div>

          <div className="p-4 bg-gray-700 rounded-lg">
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-8 h-8 flex items-center justify-center">
                <i className="ri-money-dollar-circle-line text-yellow-400 text-xl"></i>
              </div>
              <span className="text-sm text-gray-400">Dividend Yield</span>
            </div>
            <p className="text-xl font-bold text-yellow-400">2.8%</p>
            <p className="text-sm text-gray-400">Annual</p>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Performance</h3>
          <div className="flex items-center space-x-2">
            {timeframes.map((timeframe) => (
              <button
                key={timeframe}
                onClick={() => setSelectedTimeframe(timeframe)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedTimeframe === timeframe
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                {timeframe}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="date" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1F2937',
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#fff',
              }}
            />
            <Line type="monotone" dataKey="portfolio" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="sp500" stroke="#6B7280" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Holdings Table */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Holdings</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Symbol</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Name</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Shares</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Price</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Value</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Day Change</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Total Return</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((holding, index) => (
                <tr key={index} className="border-b border-gray-700 hover:bg-gray-700 transition-colors">
                  <td className="py-3 px-4">
                    <span className="font-medium text-white">{holding.symbol}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-gray-300">{holding.name}</span>
                  </td>
                  <td className="py-3 px-4 text-right text-gray-300">{holding.shares}</td>
                  <td className="py-3 px-4 text-right text-gray-300">${holding.price}</td>
                  <td className="py-3 px-4 text-right text-white font-medium">${holding.value.toLocaleString()}</td>
                  <td className={`py-3 px-4 text-right ${holding.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {holding.change > 0 ? '+' : ''}${holding.change}% ({holding.change > 0 ? '+' : ''}{holding.change}%)
                  </td>
                  <td className={`py-3 px-4 text-right ${holding.allocation > 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {holding.allocation > 0 ? '+' : ''}${holding.allocation}% ({holding.allocation > 0 ? '+' : ''}{holding.allocation}%)
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Allocation Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Asset Allocation</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={assetAllocation}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
              >
                {assetAllocation.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
          <h3 className="text-lg font-semibold text-white mb-4">Sector Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={sectorData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="value" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {recentTransactions.map((transaction, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-3">
                <div
                  className={`w-8 h-8 flex items-center justify-center rounded-full ${
                    transaction.type === 'BUY' ? 'bg-green-600' : 'bg-red-600'
                  }`}
                >
                  <i
                    className={`text-white text-sm ${
                      transaction.type === 'BUY' ? 'ri-add-line' : 'ri-subtract-line'
                    }`}
                  ></i>
                </div>
                <div>
                  <p className="text-white font-medium">{transaction.type} {transaction.symbol}</p>
                  <p className="text-gray-400 text-sm">{transaction.shares} shares at ${transaction.price}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-medium">${transaction.total.toLocaleString()}</p>
                <p className="text-gray-400 text-sm">{transaction.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Position Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl max-w-md w-full mx-4 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Add New Position</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Symbol</label>
                <input
                  type="text"
                  placeholder="e.g., AAPL"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Shares</label>
                <input
                  type="number"
                  placeholder="Number of shares"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Price</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="Purchase price"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-white"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Add Position
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
