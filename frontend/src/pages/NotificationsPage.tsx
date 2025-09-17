import React, { useState } from 'react';
import { 
  BellIcon, 
  ExclamationTriangleIcon,
  CheckCircleIcon,
  InformationCircleIcon,
  ClockIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  CreditCardIcon,
  XMarkIcon,
  EyeIcon,
  EyeSlashIcon,
  AdjustmentsHorizontalIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import { useTheme } from '../contexts/ThemeContext';

const NotificationsPage: React.FC = () => {
  const { isDark } = useTheme();
  const [selectedTab, setSelectedTab] = useState<'all' | 'upcoming' | 'overdue' | 'settings'>('all');
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'upcoming',
      title: 'Netflix Renewal Due',
      message: 'Your Netflix subscription will renew in 3 days for $15.99',
      date: '2024-12-17',
      time: '10:30 AM',
      isRead: false,
      priority: 'high',
      subscription: 'Netflix Premium',
      amount: 15.99,
    },
    {
      id: '2',
      type: 'overdue',
      title: 'Adobe Payment Failed',
      message: 'Payment for Adobe Creative Cloud failed. Please update your payment method.',
      date: '2024-12-15',
      time: '2:15 PM',
      isRead: false,
      priority: 'urgent',
      subscription: 'Adobe Creative Cloud',
      amount: 52.99,
    },
    {
      id: '3',
      type: 'new',
      title: 'New Subscription Detected',
      message: 'We detected a new subscription: Microsoft 365 for $6.99/month',
      date: '2024-12-14',
      time: '9:45 AM',
      isRead: true,
      priority: 'medium',
      subscription: 'Microsoft 365',
      amount: 6.99,
    },
    {
      id: '4',
      type: 'cancelled',
      title: 'Spotify Cancelled',
      message: 'Your Spotify Premium subscription has been successfully cancelled.',
      date: '2024-12-13',
      time: '4:20 PM',
      isRead: true,
      priority: 'low',
      subscription: 'Spotify Premium',
      amount: 9.99,
    },
    {
      id: '5',
      type: 'budget',
      title: 'Budget Alert',
      message: 'You\'re approaching your monthly subscription budget. Current spending: $127.96 / $150.00',
      date: '2024-12-12',
      time: '11:00 AM',
      isRead: true,
      priority: 'medium',
      subscription: null,
      amount: null,
    },
  ]);

  const [reminderSettings, setReminderSettings] = useState({
    upcomingCharges: { enabled: true, days: [7, 3, 1] },
    budgetAlerts: { enabled: true, threshold: 80 },
    newSubscriptions: { enabled: true },
    paymentFailures: { enabled: true },
    cancellations: { enabled: true },
  });

  const getNotificationIcon = (type: string, priority: string) => {
    const iconClass = `h-5 w-5 ${
      priority === 'urgent' ? 'text-red-500' :
      priority === 'high' ? 'text-orange-500' :
      priority === 'medium' ? 'text-yellow-500' :
      'text-blue-500'
    }`;

    switch (type) {
      case 'upcoming':
        return <CalendarIcon className={iconClass} />;
      case 'overdue':
        return <ExclamationTriangleIcon className={iconClass} />;
      case 'new':
        return <PlusIcon className={iconClass} />;
      case 'cancelled':
        return <CheckCircleIcon className={iconClass} />;
      case 'budget':
        return <CurrencyDollarIcon className={iconClass} />;
      default:
        return <BellIcon className={iconClass} />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'border-l-red-500 bg-red-50 dark:bg-red-900/20';
      case 'high':
        return 'border-l-orange-500 bg-orange-50 dark:bg-orange-900/20';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
      default:
        return 'border-l-blue-500 bg-blue-50 dark:bg-blue-900/20';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const filteredNotifications = notifications.filter(notif => {
    switch (selectedTab) {
      case 'upcoming':
        return notif.type === 'upcoming';
      case 'overdue':
        return notif.type === 'overdue';
      case 'settings':
        return false;
      default:
        return true;
    }
  });

  const unreadCount = notifications.filter(notif => !notif.isRead).length;

  const tabs = [
    { id: 'all', name: 'All', count: notifications.length },
    { id: 'upcoming', name: 'Upcoming', count: notifications.filter(n => n.type === 'upcoming').length },
    { id: 'overdue', name: 'Overdue', count: notifications.filter(n => n.type === 'overdue').length },
    { id: 'settings', name: 'Settings', count: null },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Notifications
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Stay informed about your subscription activity and important updates.
          </p>
        </div>
        <div className="flex space-x-3">
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="btn-secondary flex items-center"
            >
              <EyeIcon className="h-4 w-4 mr-2" />
              Mark All Read
            </button>
          )}
          <button className="btn-primary flex items-center">
            <PlusIcon className="h-4 w-4 mr-2" />
            Add Reminder
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Notifications</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{notifications.length}</p>
            </div>
            <BellIcon className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Unread</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{unreadCount}</p>
            </div>
            <EyeSlashIcon className="h-8 w-8 text-orange-500" />
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Upcoming</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {notifications.filter(n => n.type === 'upcoming').length}
              </p>
            </div>
            <CalendarIcon className="h-8 w-8 text-green-500" />
          </div>
        </div>
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Overdue</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {notifications.filter(n => n.type === 'overdue').length}
              </p>
            </div>
            <ExclamationTriangleIcon className="h-8 w-8 text-red-500" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                selectedTab === tab.id
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              {tab.name}
              {tab.count !== null && (
                <span className={`ml-2 py-0.5 px-2 rounded-full text-xs ${
                  selectedTab === tab.id
                    ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      {selectedTab === 'settings' ? (
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Notification Settings
            </h2>
            
            <div className="space-y-6">
              {/* Upcoming Charges */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">Upcoming Charge Reminders</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Get notified before subscription renewals
                  </p>
                </div>
                <button
                  onClick={() => setReminderSettings(prev => ({
                    ...prev,
                    upcomingCharges: { ...prev.upcomingCharges, enabled: !prev.upcomingCharges.enabled }
                  }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    reminderSettings.upcomingCharges.enabled ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      reminderSettings.upcomingCharges.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Budget Alerts */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">Budget Alerts</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Get notified when approaching spending limits
                  </p>
                </div>
                <button
                  onClick={() => setReminderSettings(prev => ({
                    ...prev,
                    budgetAlerts: { ...prev.budgetAlerts, enabled: !prev.budgetAlerts.enabled }
                  }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    reminderSettings.budgetAlerts.enabled ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      reminderSettings.budgetAlerts.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* New Subscriptions */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">New Subscription Alerts</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Get notified when new subscriptions are detected
                  </p>
                </div>
                <button
                  onClick={() => setReminderSettings(prev => ({
                    ...prev,
                    newSubscriptions: { ...prev.newSubscriptions, enabled: !prev.newSubscriptions.enabled }
                  }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    reminderSettings.newSubscriptions.enabled ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      reminderSettings.newSubscriptions.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Payment Failures */}
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-gray-100">Payment Failure Alerts</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Get notified when payments fail
                  </p>
                </div>
                <button
                  onClick={() => setReminderSettings(prev => ({
                    ...prev,
                    paymentFailures: { ...prev.paymentFailures, enabled: !prev.paymentFailures.enabled }
                  }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    reminderSettings.paymentFailures.enabled ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      reminderSettings.paymentFailures.enabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-12">
              <BellIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">
                No notifications found.
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification, index) => (
              <div
                key={notification.id}
                className={`card p-6 border-l-4 ${getPriorityColor(notification.priority)} ${
                  !notification.isRead ? 'ring-2 ring-primary-200 dark:ring-primary-800' : ''
                } animate-slide-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      {getNotificationIcon(notification.type, notification.priority)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                          {notification.title}
                        </h3>
                        {!notification.isRead && (
                          <div className="h-2 w-2 bg-primary-500 rounded-full"></div>
                        )}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 mb-2">
                        {notification.message}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                        <div className="flex items-center">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          {notification.date}
                        </div>
                        <div className="flex items-center">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          {notification.time}
                        </div>
                        {notification.subscription && (
                          <div className="flex items-center">
                            <CreditCardIcon className="h-4 w-4 mr-1" />
                            {notification.subscription}
                          </div>
                        )}
                        {notification.amount && (
                          <div className="flex items-center">
                            <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                            ${notification.amount}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {!notification.isRead && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                      >
                        <EyeIcon className="h-5 w-5" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    >
                      <XMarkIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;
