import React, { useState } from 'react';
import { 
  CurrencyDollarIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  PlusIcon,
  CalendarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  EyeIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';

const BudgetPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'yearly'>('monthly');

  // Mock data for budget tracking
  const budgetData = {
    monthly: {
      limit: 150,
      spent: 127.96,
      remaining: 22.04,
      percentage: 85.3,
      categories: [
        { name: 'Entertainment', spent: 45.99, limit: 60, percentage: 76.7 },
        { name: 'Productivity', spent: 59.98, limit: 50, percentage: 119.9 },
        { name: 'Cloud Storage', spent: 19.99, limit: 25, percentage: 79.9 },
        { name: 'News & Media', spent: 17.99, limit: 20, percentage: 89.9 },
        { name: 'Other', spent: 18.99, limit: 20, percentage: 94.9 },
      ],
      trends: [
        { month: 'Aug', amount: 98.50 },
        { month: 'Sep', amount: 112.30 },
        { month: 'Oct', amount: 105.80 },
        { month: 'Nov', amount: 127.96 },
      ],
    },
    yearly: {
      limit: 1800,
      spent: 1535.52,
      remaining: 264.48,
      percentage: 85.3,
      categories: [
        { name: 'Entertainment', spent: 551.88, limit: 720, percentage: 76.7 },
        { name: 'Productivity', spent: 719.76, limit: 600, percentage: 119.9 },
        { name: 'Cloud Storage', spent: 239.88, limit: 300, percentage: 79.9 },
        { name: 'News & Media', spent: 215.88, limit: 240, percentage: 89.9 },
        { name: 'Other', spent: 227.88, limit: 240, percentage: 94.9 },
      ],
      trends: [
        { month: 'Jan', amount: 125.30 },
        { month: 'Feb', amount: 118.50 },
        { month: 'Mar', amount: 132.80 },
        { month: 'Apr', amount: 98.50 },
        { month: 'May', amount: 112.30 },
        { month: 'Jun', amount: 105.80 },
        { month: 'Jul', amount: 127.96 },
        { month: 'Aug', amount: 98.50 },
        { month: 'Sep', amount: 112.30 },
        { month: 'Oct', amount: 105.80 },
        { month: 'Nov', amount: 127.96 },
      ],
    },
  };

  const currentData = budgetData[selectedPeriod];
  const isOverBudget = currentData.spent > currentData.limit;
  const isNearLimit = currentData.percentage > 80;

  const getStatusColor = () => {
    if (isOverBudget) return 'text-red-600 dark:text-red-400';
    if (isNearLimit) return 'text-orange-600 dark:text-orange-400';
    return 'text-green-600 dark:text-green-400';
  };

  const getStatusIcon = () => {
    if (isOverBudget) return <ExclamationTriangleIcon className="h-5 w-5 text-red-500" />;
    if (isNearLimit) return <ExclamationTriangleIcon className="h-5 w-5 text-orange-500" />;
    return <CheckCircleIcon className="h-5 w-5 text-green-500" />;
  };

  const getProgressColor = () => {
    if (isOverBudget) return 'bg-red-500';
    if (isNearLimit) return 'bg-orange-500';
    return 'bg-green-500';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Budget Management
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Track and manage your subscription spending across different categories.
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-primary flex items-center">
            <PlusIcon className="h-4 w-4 mr-2" />
            Set Budget
          </button>
        </div>
      </div>

      {/* Period Toggle */}
      <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1 w-fit">
        {(['monthly', 'yearly'] as const).map((period) => (
          <button
            key={period}
            onClick={() => setSelectedPeriod(period)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors capitalize ${
              selectedPeriod === period
                ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Budget</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                ${currentData.limit}
              </p>
            </div>
            <CurrencyDollarIcon className="h-8 w-8 text-blue-500" />
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${getProgressColor()} transition-all duration-500`}
              style={{ width: `${Math.min(currentData.percentage, 100)}%` }}
            />
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Amount Spent</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                ${currentData.spent.toFixed(2)}
              </p>
            </div>
            <ChartBarIcon className="h-8 w-8 text-green-500" />
          </div>
          <div className="flex items-center">
            {getStatusIcon()}
            <span className={`ml-2 text-sm font-medium ${getStatusColor()}`}>
              {isOverBudget ? 'Over Budget' : isNearLimit ? 'Near Limit' : 'On Track'}
            </span>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Remaining</p>
              <p className={`text-2xl font-bold ${getStatusColor()}`}>
                ${currentData.remaining.toFixed(2)}
              </p>
            </div>
            <CalendarIcon className="h-8 w-8 text-purple-500" />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {currentData.percentage.toFixed(1)}% of budget used
          </p>
        </div>
      </div>

      {/* Budget Alert */}
      {(isOverBudget || isNearLimit) && (
        <div className={`card p-6 border-l-4 ${
          isOverBudget 
            ? 'border-red-500 bg-red-50 dark:bg-red-900/20' 
            : 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
        }`}>
          <div className="flex items-center space-x-3">
            <ExclamationTriangleIcon className={`h-6 w-6 ${
              isOverBudget ? 'text-red-500' : 'text-orange-500'
            }`} />
            <div>
              <h3 className={`font-semibold ${
                isOverBudget ? 'text-red-900 dark:text-red-100' : 'text-orange-900 dark:text-orange-100'
              }`}>
                {isOverBudget ? 'Budget Exceeded' : 'Budget Warning'}
              </h3>
              <p className={`text-sm ${
                isOverBudget ? 'text-red-800 dark:text-red-200' : 'text-orange-800 dark:text-orange-200'
              }`}>
                {isOverBudget 
                  ? `You've exceeded your ${selectedPeriod} budget by $${Math.abs(currentData.remaining).toFixed(2)}.`
                  : `You're approaching your ${selectedPeriod} budget limit. Consider reviewing your subscriptions.`
                }
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Breakdown */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Spending by Category
            </h2>
            <AdjustmentsHorizontalIcon className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {currentData.categories.map((category, index) => (
              <div key={category.name} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {category.name}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      ${category.spent.toFixed(2)}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      / ${category.limit}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${
                      category.percentage > 100 ? 'bg-red-500' :
                      category.percentage > 80 ? 'bg-orange-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(category.percentage, 100)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {category.percentage.toFixed(1)}% used
                  </span>
                  {category.percentage > 100 && (
                    <span className="text-xs text-red-600 dark:text-red-400 font-medium">
                      Over budget
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spending Trends */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              Spending Trends
            </h2>
            <ChartBarIcon className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {currentData.trends.map((trend, index) => (
              <div key={trend.month} className="flex items-center justify-between animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-center space-x-3">
                  <div className="w-8 text-sm font-medium text-gray-600 dark:text-gray-400">
                    {trend.month}
                  </div>
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2 max-w-32">
                    <div
                      className="h-2 bg-primary-500 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${(trend.amount / Math.max(...currentData.trends.map(t => t.amount))) * 100}%` 
                      }}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    ${trend.amount.toFixed(2)}
                  </span>
                  {index > 0 && (
                    <div className="flex items-center">
                      {trend.amount > currentData.trends[index - 1].amount ? (
                        <ArrowTrendingUpIcon className="h-4 w-4 text-red-500" />
                      ) : (
                        <ArrowTrendingDownIcon className="h-4 w-4 text-green-500" />
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Budget Recommendations */}
      <div className="card p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
          Budget Recommendations
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
            <div className="flex items-center space-x-3 mb-3">
              <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                <ArrowTrendingDownIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-100">Reduce Spending</h3>
            </div>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Consider cancelling unused subscriptions or switching to cheaper alternatives.
            </p>
          </div>

          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
            <div className="flex items-center space-x-3 mb-3">
              <div className="h-10 w-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                <CalendarIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="font-semibold text-green-900 dark:text-green-100">Annual Plans</h3>
            </div>
            <p className="text-sm text-green-800 dark:text-green-200">
              Switch to annual billing for services you use regularly to save money.
            </p>
          </div>

          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
            <div className="flex items-center space-x-3 mb-3">
              <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <EyeIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="font-semibold text-purple-900 dark:text-purple-100">Monitor Usage</h3>
            </div>
            <p className="text-sm text-purple-800 dark:text-purple-200">
              Track which services you actually use and cancel the ones you don't need.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetPage;
