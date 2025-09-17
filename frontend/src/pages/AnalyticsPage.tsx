import React, { useState } from 'react';
import { 
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  CreditCardIcon,
  ClockIcon,
  EyeIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  FunnelIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline';

interface MonthlyData {
  month: string;
  amount: number;
  subscriptions: number;
}

interface CategoryData {
  name: string;
  count: number;
  percentage: number;
}

interface SourceData {
  name: string;
  amount: number;
  description: string;
}

interface SpendingData {
  total: number;
  average: number;
  change: number;
  trend: string;
  monthly: MonthlyData[];
}

interface SubscriptionData {
  total: number;
  active: number;
  cancelled: number;
  change: number;
  trend: string;
  categories: CategoryData[];
}

interface SavingsData {
  total: number;
  average: number;
  potential: number;
  change: number;
  trend: string;
  sources: SourceData[];
}

const AnalyticsPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'6months' | '1year' | '2years'>('1year');
  const [selectedMetric, setSelectedMetric] = useState<'spending' | 'subscriptions' | 'savings'>('spending');

  // Mock analytics data
  const analyticsData = {
    spending: {
      total: 1535.52,
      average: 127.96,
      change: 12.5,
      trend: 'up',
      monthly: [
        { month: 'Jan', amount: 125.30, subscriptions: 8 },
        { month: 'Feb', amount: 118.50, subscriptions: 7 },
        { month: 'Mar', amount: 132.80, subscriptions: 9 },
        { month: 'Apr', amount: 98.50, subscriptions: 6 },
        { month: 'May', amount: 112.30, subscriptions: 8 },
        { month: 'Jun', amount: 105.80, subscriptions: 7 },
        { month: 'Jul', amount: 127.96, subscriptions: 9 },
        { month: 'Aug', amount: 98.50, subscriptions: 6 },
        { month: 'Sep', amount: 112.30, subscriptions: 8 },
        { month: 'Oct', amount: 105.80, subscriptions: 7 },
        { month: 'Nov', amount: 127.96, subscriptions: 9 },
        { month: 'Dec', amount: 127.96, subscriptions: 9 },
      ],
    } as SpendingData,
    subscriptions: {
      total: 9,
      active: 7,
      cancelled: 2,
      change: -1,
      trend: 'down',
      categories: [
        { name: 'Entertainment', count: 3, percentage: 33.3 },
        { name: 'Productivity', count: 2, percentage: 22.2 },
        { name: 'Cloud Storage', count: 2, percentage: 22.2 },
        { name: 'News & Media', count: 1, percentage: 11.1 },
        { name: 'Other', count: 1, percentage: 11.1 },
      ],
    } as SubscriptionData,
    savings: {
      total: 245.50,
      average: 20.46,
      potential: 89.99,
      change: 8.2,
      trend: 'up',
      sources: [
        { name: 'Annual Plans', amount: 120.00, description: 'Switched to yearly billing' },
        { name: 'Cancelled Unused', amount: 75.50, description: 'Removed unused subscriptions' },
        { name: 'Downgraded Plans', amount: 50.00, description: 'Switched to cheaper tiers' },
      ],
    } as SavingsData,
  };

  const currentData = analyticsData[selectedMetric];

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? (
      <ArrowTrendingUpIcon className="h-4 w-4 text-green-500" />
    ) : (
      <ArrowTrendingDownIcon className="h-4 w-4 text-red-500" />
    );
  };

  const getTrendColor = (trend: string) => {
    return trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
  };

  const getAverageValue = () => {
    if (selectedMetric === 'spending') {
      return (currentData as SpendingData).average;
    } else if (selectedMetric === 'savings') {
      return (currentData as SavingsData).average;
    } else {
      return (currentData as SubscriptionData).active;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Analytics
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Detailed insights into your subscription spending and usage patterns.
          </p>
        </div>
        <div className="flex space-x-3">
          <button className="btn-secondary flex items-center">
            <CalendarIcon className="h-4 w-4 mr-2" />
            {selectedPeriod === '6months' ? '6 Months' : selectedPeriod === '1year' ? '1 Year' : '2 Years'}
          </button>
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value as 'spending' | 'subscriptions' | 'savings')}
            className="input-field"
          >
            <option value="spending">Spending</option>
            <option value="subscriptions">Subscriptions</option>
            <option value="savings">Savings</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {selectedMetric === 'spending' ? 'Total Spent' : selectedMetric === 'subscriptions' ? 'Total Subscriptions' : 'Total Saved'}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {selectedMetric === 'spending' || selectedMetric === 'savings' ? 
                  `$${currentData.total.toFixed(2)}` : 
                  currentData.total
                }
              </p>
            </div>
            <CurrencyDollarIcon className="h-8 w-8 text-blue-500" />
          </div>
          <div className="flex items-center">
            {getTrendIcon(currentData.trend)}
            <span className={`ml-2 text-sm font-medium ${getTrendColor(currentData.trend)}`}>
              {currentData.change > 0 ? '+' : ''}{currentData.change}%
            </span>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Average {selectedMetric === 'spending' ? 'Monthly' : selectedMetric === 'subscriptions' ? 'Active' : 'Monthly'}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {selectedMetric === 'spending' || selectedMetric === 'savings' ? `$${getAverageValue().toFixed(2)}` : getAverageValue()}
              </p>
            </div>
            <ChartBarIcon className="h-8 w-8 text-green-500" />
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {selectedMetric === 'spending' ? 'Per month' : selectedMetric === 'subscriptions' ? 'Currently active' : 'Savings per month'}
          </p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {selectedMetric === 'spending' ? 'Peak Month' : selectedMetric === 'subscriptions' ? 'Cancelled' : 'Potential Savings'}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {selectedMetric === 'spending' ? 
                  `$${Math.max(...(currentData as SpendingData).monthly.map(m => m.amount)).toFixed(2)}` :
                  selectedMetric === 'subscriptions' ? 
                  (currentData as SubscriptionData).cancelled :
                  `$${(currentData as SavingsData).potential.toFixed(2)}`
                }
              </p>
            </div>
            {selectedMetric === 'spending' ? (
              <ArrowTrendingUpIcon className="h-8 w-8 text-orange-500" />
            ) : selectedMetric === 'subscriptions' ? (
              <CreditCardIcon className="h-8 w-8 text-red-500" />
            ) : (
              <EyeIcon className="h-8 w-8 text-purple-500" />
            )}
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {selectedMetric === 'spending' ? 'Highest spending month' : selectedMetric === 'subscriptions' ? 'Total cancelled' : 'Additional savings possible'}
          </p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Growth Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {currentData.change > 0 ? '+' : ''}{currentData.change}%
              </p>
            </div>
            <div className="flex items-center">
              {currentData.trend === 'up' ? (
                <ArrowUpIcon className="h-8 w-8 text-green-500" />
              ) : (
                <ArrowDownIcon className="h-8 w-8 text-red-500" />
              )}
            </div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {selectedMetric === 'spending' ? 'vs last period' : selectedMetric === 'subscriptions' ? 'vs last month' : 'vs last period'}
          </p>
        </div>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Spending Trend Chart */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {selectedMetric === 'spending' ? 'Monthly Spending' : selectedMetric === 'subscriptions' ? 'Subscription Count' : 'Monthly Savings'}
            </h2>
            <ChartBarIcon className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {selectedMetric === 'spending' && (currentData as SpendingData).monthly.map((month, index) => (
              <div key={month.month} className="flex items-center justify-between animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-center space-x-3">
                  <div className="w-12 text-sm font-medium text-gray-600 dark:text-gray-400">
                    {month.month}
                  </div>
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3 max-w-40">
                    <div
                      className="h-3 bg-primary-500 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${(month.amount / Math.max(...(currentData as SpendingData).monthly.map(m => m.amount))) * 100}%` 
                      }}
                    />
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    ${month.amount.toFixed(2)}
                  </span>
                  {index > 0 && (
                    <div className="flex items-center">
                      {month.amount > (currentData as SpendingData).monthly[index - 1].amount ? (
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

        {/* Category Distribution */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {selectedMetric === 'spending' ? 'Spending by Category' : selectedMetric === 'subscriptions' ? 'Subscriptions by Category' : 'Savings Sources'}
            </h2>
            <AdjustmentsHorizontalIcon className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {selectedMetric === 'savings' ? (
              (currentData as SavingsData).sources.map((source, index) => (
                <div key={source.name} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {source.name}
                    </span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      ${source.amount.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                    {source.description}
                  </p>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 bg-green-500 rounded-full transition-all duration-500"
                      style={{ width: `${(source.amount / Math.max(...(currentData as SavingsData).sources.map(s => s.amount))) * 100}%` }}
                    />
                  </div>
                </div>
              ))
            ) : (
              (currentData as SubscriptionData).categories.map((category, index) => (
                <div key={category.name} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {category.name}
                    </span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      {category.count} {selectedMetric === 'spending' ? 'subscriptions' : 'services'}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 bg-primary-500 rounded-full transition-all duration-500"
                      style={{ width: `${category.percentage}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {category.percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Top Insights</h3>
            <FunnelIcon className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {selectedMetric === 'spending' ? 'Your spending increased by 12.5% this month' : 
                 selectedMetric === 'subscriptions' ? 'You cancelled 2 subscriptions this month' : 
                 'You saved $245.50 this year'}
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {selectedMetric === 'spending' ? 'Entertainment is your largest expense category' : 
                 selectedMetric === 'subscriptions' ? 'Entertainment has the most subscriptions' : 
                 'Annual plans saved you the most money'}
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {selectedMetric === 'spending' ? 'Consider reviewing unused subscriptions' : 
                 selectedMetric === 'subscriptions' ? 'You have 7 active subscriptions' : 
                 'You could save an additional $89.99'}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Trends</h3>
            <ClockIcon className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">This Month</span>
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {selectedMetric === 'spending' ? '$127.96' : 
                 selectedMetric === 'subscriptions' ? '7 active' : 
                 '$20.46 saved'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Last Month</span>
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {selectedMetric === 'spending' ? '$105.80' : 
                 selectedMetric === 'subscriptions' ? '8 active' : 
                 '$18.92 saved'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Change</span>
              <span className={`text-sm font-semibold ${currentData.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {currentData.change > 0 ? '+' : ''}{currentData.change}%
              </span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Recommendations</h3>
            <EyeIcon className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                {selectedMetric === 'spending' ? 'Consider annual plans for 20% savings' : 
                 selectedMetric === 'subscriptions' ? 'Review unused subscriptions monthly' : 
                 'Switch to annual billing for more savings'}
              </p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-sm text-green-800 dark:text-green-300">
                {selectedMetric === 'spending' ? 'Set up spending alerts for $150/month' : 
                 selectedMetric === 'subscriptions' ? 'Use family plans to share costs' : 
                 'Track your savings goals monthly'}
              </p>
            </div>
            <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-300">
                {selectedMetric === 'spending' ? 'Review subscription usage weekly' : 
                 selectedMetric === 'subscriptions' ? 'Cancel unused trials immediately' : 
                 'Set up automatic savings transfers'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
