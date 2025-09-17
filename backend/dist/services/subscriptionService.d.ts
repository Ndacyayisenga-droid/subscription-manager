export declare class SubscriptionService {
    static detectAndCreateSubscriptions(userId: string): Promise<{
        userId: string;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        amount: number;
        merchantName: string;
        category: string | null;
        transactionId: string | null;
        frequency: string;
        nextBillingDate: Date | null;
        canCancelOnline: boolean;
        cancellationUrl: string | null;
    }[]>;
    static getUserSubscriptions(userId: string): Promise<{
        userId: string;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        amount: number;
        merchantName: string;
        category: string | null;
        transactionId: string | null;
        frequency: string;
        nextBillingDate: Date | null;
        canCancelOnline: boolean;
        cancellationUrl: string | null;
    }[]>;
    static getActiveSubscriptions(userId: string): Promise<{
        userId: string;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        amount: number;
        merchantName: string;
        category: string | null;
        transactionId: string | null;
        frequency: string;
        nextBillingDate: Date | null;
        canCancelOnline: boolean;
        cancellationUrl: string | null;
    }[]>;
    static updateSubscription(subscriptionId: string, userId: string, updateData: any): Promise<{
        userId: string;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        amount: number;
        merchantName: string;
        category: string | null;
        transactionId: string | null;
        frequency: string;
        nextBillingDate: Date | null;
        canCancelOnline: boolean;
        cancellationUrl: string | null;
    }>;
    static cancelSubscription(subscriptionId: string, userId: string): Promise<{
        userId: string;
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        amount: number;
        merchantName: string;
        category: string | null;
        transactionId: string | null;
        frequency: string;
        nextBillingDate: Date | null;
        canCancelOnline: boolean;
        cancellationUrl: string | null;
    }>;
    static getUpcomingCharges(userId: string, daysAhead?: number): Promise<{
        subscription: {
            userId: string;
            name: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            isActive: boolean;
            amount: number;
            merchantName: string;
            category: string | null;
            transactionId: string | null;
            frequency: string;
            nextBillingDate: Date | null;
            canCancelOnline: boolean;
            cancellationUrl: string | null;
        };
        daysUntilCharge: number;
    }[]>;
    static getMonthlyCost(userId: string): Promise<number>;
    private static calculateNextBillingDate;
    private static categorizeSubscription;
}
//# sourceMappingURL=subscriptionService.d.ts.map