import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  CreditCardIcon, 
  CurrencyDollarIcon, 
  CalendarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  PlusIcon,
  BellIcon,
  ChartBarIcon,
  EyeIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  AdjustmentsHorizontalIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { apiService } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const DashboardPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('month');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: () => apiService.getDashboardStats(),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!stats?.success) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 dark:text-red-400">Failed to load dashboard data</p>
      </div>
    );
  }

  const dashboardData = stats.data!;

  // Mock data for enhanced features
  const spendingByCategory = [
    { category: 'Entertainment', amount: 45.99, percentage: 35, color: 'bg-blue-500' },
    { category: 'Productivity', amount: 29.99, percentage: 23, color: 'bg-green-500' },
    { category: 'Cloud Storage', amount: 19.99, percentage: 15, color: 'bg-purple-500' },
    { category: 'News & Media', amount: 15.99, percentage: 12, color: 'bg-yellow-500' },
    { category: 'Other', amount: 18.99, percentage: 15, color: 'bg-gray-500' },
  ];

  const recentActivity = [
    { type: 'renewal', service: 'Netflix', amount: 15.99, date: '2 days ago', status: 'success' },
    { type: 'cancelled', service: 'Spotify', amount: 9.99, date: '1 week ago', status: 'cancelled' },
    { type: 'new', service: 'Adobe Creative', amount: 52.99, date: '2 weeks ago', status: 'new' },
    { type: 'upcoming', service: 'Microsoft 365', amount: 6.99, date: 'in 3 days', status: 'upcoming' },
  ];

  const upcomingRenewals = [
    { service: 'Netflix', amount: 15.99, date: 'Dec 20, 2024', daysLeft: 3, category: 'Entertainment' },
    { service: 'Adobe Creative', amount: 52.99, date: 'Dec 25, 2024', daysLeft: 8, category: 'Productivity' },
    { service: 'Dropbox', amount: 9.99, date: 'Dec 28, 2024', daysLeft: 11, category: 'Cloud Storage' },
    { service: 'The New York Times', amount: 17.99, date: 'Jan 2, 2025', daysLeft: 16, category: 'News & Media' },
  ];

  const statCards = [
    {
      name: 'Total Subscriptions',
      value: dashboardData.totalSubscriptions,
      icon: CreditCardIcon,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      textColor: 'text-blue-600 dark:text-blue-400',
      change: '+2',
      changeType: 'positive' as const,
    },
    {
      name: 'Active Subscriptions',
      value: dashboardData.activeSubscriptions,
      icon: ArrowTrendingUpIcon,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      textColor: 'text-green-600 dark:text-green-400',
      change: '+1',
      changeType: 'positive' as const,
    },
    {
      name: 'Monthly Cost',
      value: `$${dashboardData.monthlyCost.toFixed(2)}`,
      icon: CurrencyDollarIcon,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
      textColor: 'text-yellow-600 dark:text-yellow-400',
      change: '+$12.50',
      changeType: 'negative' as const,
    },
    {
      name: 'Upcoming Charges',
      value: dashboardData.upcomingCharges.length,
      icon: CalendarIcon,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      textColor: 'text-purple-600 dark:text-purple-400',
      change: '3 days',
      changeType: 'neutral' as const,
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header with Search and Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Dashboard
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Welcome back! Here's an overview of your subscriptions.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Bar */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search subscriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">All Categories</option>
            <option value="entertainment">Entertainment</option>
            <option value="productivity">Productivity</option>
            <option value="cloud">Cloud Storage</option>
            <option value="news">News & Media</option>
            <option value="other">Other</option>
          </select>
          
          {/* Period Selector */}
          <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            {(['week', 'month', 'year'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                  selectedPeriod === period
                    ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => (
          <div 
            key={stat.name} 
            className="card p-6 hover:shadow-lg transition-all duration-300 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                  {stat.name}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {stat.value}
                </p>
                <div className="flex items-center mt-2">
                  {stat.changeType === 'positive' && (
                    <ArrowTrendingUpIcon className="h-4 w-4 text-green-500 mr-1" />
                  )}
                  {stat.changeType === 'negative' && (
                    <ArrowTrendingDownIcon className="h-4 w-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600 dark:text-green-400' :
                    stat.changeType === 'negative' ? 'text-red-600 dark:text-red-400' :
                    'text-gray-600 dark:text-gray-400'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.textColor}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Spending Analytics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Spending by Category */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Spending by Category
              </h2>
              <ChartBarIcon className="h-5 w-5 text-gray-400" />
            </div>
            
            <div className="space-y-4">
              {spendingByCategory.map((item, index) => (
                <div key={item.category} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {item.category}
                    </span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                      ${item.amount}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${item.color} transition-all duration-500`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Renewals */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Upcoming Renewals
              </h2>
              <BellIcon className="h-5 w-5 text-gray-400" />
            </div>
            
            <div className="space-y-4">
              {upcomingRenewals.map((renewal, index) => (
                <div
                  key={renewal.service}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                      <CreditCardIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-gray-100">
                        {renewal.service}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {renewal.category} • {renewal.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      ${renewal.amount}
                    </p>
                    <div className="flex items-center">
                      <ClockIcon className="h-4 w-4 text-orange-500 mr-1" />
                      <span className="text-sm text-orange-600 dark:text-orange-400">
                        {renewal.daysLeft} days left
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full btn-primary text-left flex items-center">
                <PlusIcon className="h-4 w-4 mr-3" />
                Add Subscription
              </button>
              <button className="w-full btn-secondary text-left flex items-center">
                <ChartBarIcon className="h-4 w-4 mr-3" />
                Detect Subscriptions
              </button>
              <button className="w-full btn-secondary text-left flex items-center">
                <CreditCardIcon className="h-4 w-4 mr-3" />
                View All Subscriptions
              </button>
              <button className="w-full btn-secondary text-left flex items-center">
                <BellIcon className="h-4 w-4 mr-3" />
                Set Reminders
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                    activity.status === 'success' ? 'bg-green-100 dark:bg-green-900/30' :
                    activity.status === 'cancelled' ? 'bg-red-100 dark:bg-red-900/30' :
                    activity.status === 'new' ? 'bg-blue-100 dark:bg-blue-900/30' :
                    'bg-orange-100 dark:bg-orange-900/30'
                  }`}>
                    {activity.status === 'success' && <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />}
                    {activity.status === 'cancelled' && <ExclamationTriangleIcon className="h-4 w-4 text-red-600 dark:text-red-400" />}
                    {activity.status === 'new' && <PlusIcon className="h-4 w-4 text-blue-600 dark:text-blue-400" />}
                    {activity.status === 'upcoming' && <ClockIcon className="h-4 w-4 text-orange-600 dark:text-orange-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                      {activity.service}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {activity.date} • ${activity.amount}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Budget Alert */}
          <div className="card p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border-orange-200 dark:border-orange-800">
            <div className="flex items-center space-x-3 mb-3">
              <ExclamationTriangleIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              <h3 className="text-lg font-semibold text-orange-900 dark:text-orange-100">
                Budget Alert
              </h3>
            </div>
            <p className="text-sm text-orange-800 dark:text-orange-200 mb-3">
              You're approaching your monthly subscription budget of $150.
            </p>
            <div className="w-full bg-orange-200 dark:bg-orange-800 rounded-full h-2 mb-3">
              <div className="bg-orange-600 h-2 rounded-full" style={{ width: '85%' }} />
            </div>
            <p className="text-xs text-orange-700 dark:text-orange-300">
              $127.96 / $150.00 (85%)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
