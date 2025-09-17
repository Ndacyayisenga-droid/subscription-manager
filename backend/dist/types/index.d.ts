export interface User {
    id: string;
    email: string;
    name?: string;
    avatar?: string;
    provider: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface BankAccount {
    id: string;
    userId: string;
    plaidItemId: string;
    plaidAccessToken: string;
    institutionName: string;
    accountName: string;
    accountType: string;
    accountId: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface Transaction {
    id: string;
    bankAccountId: string;
    plaidTransactionId: string;
    amount: number;
    date: Date;
    merchantName?: string;
    category: string[];
    description: string;
    isRecurring: boolean;
    isSubscription: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface Subscription {
    id: string;
    userId: string;
    transactionId?: string;
    name: string;
    merchantName: string;
    amount: number;
    frequency: string;
    nextBillingDate?: Date;
    isActive: boolean;
    canCancelOnline: boolean;
    cancellationUrl?: string;
    category?: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface Notification {
    id: string;
    userId: string;
    type: string;
    title: string;
    message: string;
    isRead: boolean;
    metadata?: any;
    createdAt: Date;
}
export interface UserSettings {
    id: string;
    userId: string;
    emailNotifications: boolean;
    inAppNotifications: boolean;
    subscriptionAlerts: boolean;
    upcomingChargeAlerts: boolean;
    weeklyDigest: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateUserRequest {
    email: string;
    password: string;
    name?: string;
}
export interface LoginRequest {
    email: string;
    password: string;
}
export interface AuthResponse {
    user: User;
    token: string;
}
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
export interface DashboardStats {
    totalSubscriptions: number;
    activeSubscriptions: number;
    monthlyCost: number;
    upcomingCharges: Array<{
        subscription: Subscription;
        daysUntilCharge: number;
    }>;
}
export type NotificationType = 'subscription_detected' | 'upcoming_charge' | 'cancellation_success' | 'weekly_digest';
export interface CreateNotificationRequest {
    userId: string;
    type: NotificationType;
    title: string;
    message: string;
    metadata?: any;
}
export interface RecurringPattern {
    merchantName: string;
    amount: number;
    frequency: 'monthly' | 'yearly' | 'weekly' | 'daily';
    confidence: number;
    lastTransaction: Date;
    transactionCount: number;
}
export interface ApiError {
    message: string;
    code: string;
    statusCode: number;
}
export interface JWTPayload {
    userId: string;
    email: string;
    iat: number;
    exp: number;
}
//# sourceMappingURL=index.d.ts.map