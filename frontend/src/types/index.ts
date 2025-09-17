export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  provider: string;
  createdAt: string;
  updatedAt: string;
}

export interface BankAccount {
  id: string;
  institutionName: string;
  accountName: string;
  accountType: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  bankAccountId: string;
  plaidTransactionId: string;
  amount: number;
  date: string;
  merchantName?: string;
  category: string[];
  description: string;
  isRecurring: boolean;
  isSubscription: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  transactionId?: string;
  name: string;
  merchantName: string;
  amount: number;
  frequency: string;
  nextBillingDate?: string;
  isActive: boolean;
  canCancelOnline: boolean;
  cancellationUrl?: string;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  metadata?: any;
  createdAt: string;
}

export interface UserSettings {
  id: string;
  userId: string;
  emailNotifications: boolean;
  inAppNotifications: boolean;
  subscriptionAlerts: boolean;
  upcomingChargeAlerts: boolean;
  weeklyDigest: boolean;
  createdAt: string;
  updatedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
  };
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface DashboardStats {
  totalSubscriptions: number;
  activeSubscriptions: number;
  monthlyCost: number;
  upcomingCharges: Array<{
    subscription: Subscription;
    daysUntilCharge: number;
  }>;
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  email: string;
  password: string;
  name?: string;
}

export interface UpdateProfileForm {
  name?: string;
  avatar?: string;
}

export interface UpdateSettingsForm {
  emailNotifications?: boolean;
  inAppNotifications?: boolean;
  subscriptionAlerts?: boolean;
  upcomingChargeAlerts?: boolean;
  weeklyDigest?: boolean;
}

// Plaid Types
export interface PlaidLinkTokenResponse {
  link_token: string;
  expiration: string;
}

export interface PlaidExchangeTokenRequest {
  public_token: string;
  metadata: {
    institution: {
      name: string;
      institution_id: string;
    };
    accounts: Array<{
      id: string;
      name: string;
      type: string;
      subtype: string;
    }>;
  };
}
