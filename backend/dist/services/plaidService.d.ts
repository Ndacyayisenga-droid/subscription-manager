export declare class PlaidService {
    static createLinkToken(userId: string): Promise<import("plaid").LinkTokenCreateResponse>;
    static exchangePublicToken(publicToken: string, userId: string, metadata: any): Promise<{
        userId: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        plaidItemId: string;
        plaidAccessToken: string;
        institutionName: string;
        accountName: string;
        accountType: string;
        accountId: string;
        isActive: boolean;
    }[]>;
    static getTransactions(accessToken: string, startDate: Date, endDate: Date): Promise<import("plaid").Transaction[]>;
    static syncTransactions(bankAccountId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        plaidTransactionId: string;
        bankAccountId: string;
        amount: number;
        date: Date;
        merchantName: string | null;
        category: string;
        description: string;
        isRecurring: boolean;
        isSubscription: boolean;
    }[]>;
    static detectRecurringTransactions(userId: string): Promise<{
        merchantName: any;
        amount: any;
        frequency: string;
        confidence: number;
        lastTransaction: any;
        transactionCount: number;
        transactions: any[];
    }[]>;
    private static determineFrequency;
}
//# sourceMappingURL=plaidService.d.ts.map