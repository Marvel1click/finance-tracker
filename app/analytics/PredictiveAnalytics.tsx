
'use client';

import { useState } from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Area, AreaChart } from 'recharts';

const forecastData = [
  { month: 'Jan', actual: 16800, predicted: 16800, savings: 2700 },
  { month: 'Feb', actual: 17500, predicted: 17400, savings: 2800 },
  { month: 'Mar', actual: 18200, predicted: 18100, savings: 2900 },
  { month: 'Apr', actual: null, predicted: 18800, savings: 3000 },
  { month: 'May', actual: null, predicted: 19500, savings: 3100 },
  { month: 'Jun', actual: null, predicted: 20300, savings: 3200 },
  { month: 'Jul', actual: null, predicted: 21100, savings: 3300 },
  { month: 'Aug', actual: null, predicted: 21900, savings: 3400 },
  { month: 'Sep', actual: null, predicted: 22800, savings: 3500 },
  { month: 'Oct', actual: null, predicted: 23700, savings: 3600 },
  { month: 'Nov', actual: null, predicted: 24600, savings: 3700 },
  { month: 'Dec', actual: null, predicted: 25500, savings: 3800 },
];

const riskAnalysis = [
  { category: 'Emergency Fund', current: 85, target: 100, risk: 'Low' },
  { category: 'Debt-to-Income', current: 28, target: 30, risk: 'Low' },
  { category: 'Investment Diversity', current: 75, target: 80, risk: 'Medium' },
  { category: 'Insurance Coverage', current: 60, target: 90, risk: 'High' },
  { category: 'Retirement Savings', current: 45, target: 65, risk: 'Medium' },
];

const spendingTrends = [
  { month: 'Jan', housing: 2800, food: 1200, transport: 600, other: 1200 },
  { month: 'Feb', housing: 2800, food: 1150, transport: 650, other: 1300 },
  { month: 'Mar', housing: 2800, food: 1300, transport: 580, other: 1100 },
  { month: 'Apr', housing: 2850, food: 1250, transport: 620, other: 1200 },
  { month: 'May', housing: 2850, food: 1180, transport: 640, other: 1150 },
  { month: 'Jun', housing: 2850, food: 1220, transport: 610, other: 1250 },
];

export default function PredictiveAnalytics() {
  const [showGoalModal, setShowGoalModal] = useState(false);

  const insights = [
    {
      type: 'positive',
      title: 'Strong Savings Trajectory',
      description: 'Your current savings rate of 31.8% is excellent. You\'re on track to reach your emergency fund goal by July.',
      impact: 'High',
      icon: 'ri-arrow-up-circle-line'
    },
    {
      type: 'warning',
      title: 'Insurance Coverage Gap',
      description: 'Your current insurance coverage is 60% of recommended levels. Consider increasing coverage to reduce financial risk.',
      impact: 'Medium',
      icon: 'ri-shield-line'
    },
    {
      type: 'info',
      title: 'Investment Rebalancing',
      description: 'Your portfolio has drifted from target allocation. Consider rebalancing to maintain optimal risk levels.',
      impact: 'Medium',
      icon: 'ri-scales-line'
    },
    {
      type: 'positive',
      title: 'Debt Management',
      description: 'Your debt-to-income ratio of 28% is healthy. Continue current payment strategy to maintain low risk.',
      impact: 'Low',
      icon: 'ri-medal-line'
    },
  ];

  const goals = [
    { id: 'retirement', name: 'Retirement Fund', target: 1000000, current: 54800, deadline: '2044-12-31' },
    { id: 'house', name: 'House Down Payment', target: 100000, current: 25000, deadline: '2026-06-30' },
    { id: 'emergency', name: 'Emergency Fund', target: 30000, current: 25500, deadline: '2024-12-31' },
    { id: 'vacation', name: 'Vacation Fund', target: 8000, current: 3200, deadline: '2024-08-15' },
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-green-400 bg-green-900/30';
      case 'Medium': return 'text-yellow-400 bg-yellow-900/30';
      case 'High': return 'text-red-400 bg-red-900/30';
      default: return 'text-gray-400 bg-gray-900/30';
    }
  };

  const getInsightColor = (type: string) => {
    switch (type) {
      case 'positive': return 'border-green-600 bg-green-900/20';
      case 'warning': return 'border-yellow-600 bg-yellow-900/20';
      case 'info': return 'border-blue-600 bg-blue-900/20';
      default: return 'border-gray-600 bg-gray-900/20';
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'positive': return 'text-green-400';
      case 'warning': return 'text-yellow-400';
      case 'info': return 'text-blue-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      {/* Financial Health Score */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Financial Health Score</h3>
          <div className="flex items-center space-x-2">
            <div className="w-16 h-16 flex items-center justify-center bg-green-600 rounded-full">
              <span className="text-2xl font-bold text-white">78</span>
            </div>
            <div>
              <p className="text-sm text-gray-300">Overall Score</p>
              <p className="text-xs text-green-400">+5 from last month</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {riskAnalysis.map((item, index) => (
            <div key={index} className="p-4 bg-gray-700 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-white">{item.category}</p>
                <span className={`px-2 py-1 text-xs rounded-full ${getRiskColor(item.risk)}`}>
                  {item.risk}
                </span>
              </div>
              <div className="w-full bg-gray-600 rounded-full h-2 mb-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${item.current}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-400">{item.current}% of {item.target}%</p>
            </div>
          ))}
        </div>
      </div>

      {/* Wealth Forecast */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Wealth Forecast</h3>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={forecastData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              formatter={(value, name) => [`$${value?.toLocaleString() || 0}`, name]} 
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#F3F4F6' }}
            />
            <Area type="monotone" dataKey="savings" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
            <Line type="monotone" dataKey="actual" stroke="#3B82F6" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="predicted" stroke="#9CA3AF" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} />
          </ComposedChart>
        </ResponsiveContainer>
        <div className="mt-4 flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-gray-300">Actual Balance</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
            <span className="text-gray-300">Predicted Balance</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-gray-300">Savings Growth</span>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">AI-Powered Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.map((insight, index) => (
            <div key={index} className={`p-4 rounded-lg border ${getInsightColor(insight.type)}`}>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className={`${insight.icon} ${getInsightIcon(insight.type)} text-xl`}></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-white">{insight.title}</h4>
                    <span className="text-xs text-gray-400">{insight.impact} Impact</span>
                  </div>
                  <p className="text-sm text-gray-300">{insight.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Goals Tracking */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Financial Goals</h3>
          <button 
            onClick={() => setShowGoalModal(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Add Goal
          </button>
        </div>
        <div className="space-y-4">
          {goals.map((goal, index) => {
            const progress = (goal.current / goal.target) * 100;
            return (
              <div key={index} className="p-4 bg-gray-700 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-white">{goal.name}</h4>
                  <span className="text-sm text-gray-300">{progress.toFixed(1)}% complete</span>
                </div>
                <div className="w-full bg-gray-600 rounded-full h-2 mb-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <span>${goal.current.toLocaleString()} of ${goal.target.toLocaleString()}</span>
                  <span>Target: {new Date(goal.deadline).toLocaleDateString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Spending Trends */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-700">
        <h3 className="text-lg font-semibold text-white mb-4">Spending Trends Analysis</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={spendingTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#F3F4F6' }}
            />
            <Area type="monotone" dataKey="housing" stackId="1" stroke="#3B82F6" fill="#3B82F6" />
            <Area type="monotone" dataKey="food" stackId="1" stroke="#10B981" fill="#10B981" />
            <Area type="monotone" dataKey="transport" stackId="1" stroke="#F59E0B" fill="#F59E0B" />
            <Area type="monotone" dataKey="other" stackId="1" stroke="#EF4444" fill="#EF4444" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Goal Modal */}
      {showGoalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl max-w-md w-full mx-4 border border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-4">Add Financial Goal</h3>
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                setShowGoalModal(false);
              }}
            >
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Goal Name</label>
                <input 
                  type="text"
                  placeholder="e.g., New Car Fund"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Target Amount</label>
                <input 
                  type="number"
                  placeholder="Enter target amount"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Target Date</label>
                <input 
                  type="date"
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button 
                  type="button"
                  onClick={() => setShowGoalModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Add Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
