import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  BellIcon, 
  EnvelopeIcon, 
  DevicePhoneMobileIcon,
  ShieldCheckIcon,
  CheckIcon
} from '@heroicons/react/24/outline';
import { apiService } from '../services/api';
import { toast } from 'react-hot-toast';
import LoadingSpinner from '../components/LoadingSpinner';
import { useTheme } from '../contexts/ThemeContext';
import { UserSettings } from '../types';

const SettingsPage: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const queryClient = useQueryClient();

  const { data: settings, isLoading } = useQuery({
    queryKey: ['user-settings'],
    queryFn: () => apiService.getSettings(),
  });

  const updateSettingsMutation = useMutation({
    mutationFn: (newSettings: Partial<UserSettings>) => apiService.updateSettings(newSettings),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-settings'] });
      toast.success('Settings updated successfully!');
    },
    onError: () => {
      toast.error('Failed to update settings');
    },
  });

  const handleToggle = (setting: keyof Pick<UserSettings, 'emailNotifications' | 'inAppNotifications' | 'subscriptionAlerts' | 'upcomingChargeAlerts' | 'weeklyDigest'>) => {
    if (!settings?.data) return;
    
    const newSettings: Partial<UserSettings> = {
      ...settings.data,
      [setting]: !settings.data[setting],
    };
    
    updateSettingsMutation.mutate(newSettings);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // Create a properly typed settings object with fallback values
  const settingsData: Pick<UserSettings, 'emailNotifications' | 'inAppNotifications' | 'subscriptionAlerts' | 'upcomingChargeAlerts' | 'weeklyDigest'> = {
    emailNotifications: settings?.data?.emailNotifications ?? true,
    inAppNotifications: settings?.data?.inAppNotifications ?? true,
    subscriptionAlerts: settings?.data?.subscriptionAlerts ?? true,
    upcomingChargeAlerts: settings?.data?.upcomingChargeAlerts ?? true,
    weeklyDigest: settings?.data?.weeklyDigest ?? false,
  };

  const notificationSettings = [
    {
      key: 'emailNotifications' as const,
      title: 'Email Notifications',
      description: 'Receive notifications via email',
      icon: EnvelopeIcon,
    },
    {
      key: 'inAppNotifications' as const,
      title: 'In-App Notifications',
      description: 'Show notifications within the app',
      icon: BellIcon,
    },
    {
      key: 'subscriptionAlerts' as const,
      title: 'New Subscription Alerts',
      description: 'Get notified when new subscriptions are detected',
      icon: ShieldCheckIcon,
    },
    {
      key: 'upcomingChargeAlerts' as const,
      title: 'Upcoming Charge Alerts',
      description: 'Remind me before subscription charges',
      icon: DevicePhoneMobileIcon,
    },
    {
      key: 'weeklyDigest' as const,
      title: 'Weekly Digest',
      description: 'Receive a weekly summary of your subscriptions',
      icon: CheckIcon,
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Settings
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Manage your account settings and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Notification Settings */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Notification Preferences
            </h2>
            <div className="space-y-6">
              {notificationSettings.map((setting, index) => (
                <div 
                  key={setting.key}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center">
                      <setting.icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-gray-100">
                        {setting.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {setting.description}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggle(setting.key)}
                    disabled={updateSettingsMutation.isPending}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 ${
                      settingsData[setting.key]
                        ? 'bg-primary-600'
                        : 'bg-gray-200 dark:bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                        settingsData[setting.key]
                          ? 'translate-x-6'
                          : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* App Settings */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Appearance
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900 dark:text-gray-100">
                    Dark Mode
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Switch between light and dark themes
                  </p>
                </div>
                <button
                  onClick={toggleTheme}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 ${
                    isDark ? 'bg-primary-600' : 'bg-gray-200 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${
                      isDark ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Account
            </h3>
            <div className="space-y-3">
              <button className="w-full btn-secondary text-left">
                Change Password
              </button>
              <button className="w-full btn-secondary text-left">
                Export Data
              </button>
              <button className="w-full text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 py-2 px-3 rounded-lg transition-colors duration-200">
                Delete Account
              </button>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              About
            </h3>
            <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <p>Version 1.0.0</p>
              <p>Built with React & TailwindCSS</p>
              <p>© 2024 Subscription Manager</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
