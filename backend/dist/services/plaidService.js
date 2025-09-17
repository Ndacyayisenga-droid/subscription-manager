"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlaidService = void 0;
const plaid_1 = require("plaid");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const configuration = new plaid_1.Configuration({
    basePath: plaid_1.PlaidEnvironments[process.env.PLAID_ENV],
    baseOptions: {
        headers: {
            'PLAID-CLIENT-ID': process.env.PLAID_CLIENT_ID,
            'PLAID-SECRET': process.env.PLAID_SECRET,
        },
    },
});
const plaidClient = new plaid_1.PlaidApi(configuration);
class PlaidService {
    static async createLinkToken(userId) {
        try {
            const request = {
                user: {
                    client_user_id: userId,
                },
                client_name: 'Subscription Manager',
                products: [plaid_1.Products.Transactions],
                country_codes: [plaid_1.CountryCode.Us],
                language: 'en',
                webhook: `${process.env.FRONTEND_URL}/api/webhooks/plaid`,
            };
            const response = await plaidClient.linkTokenCreate(request);
            return response.data;
        }
        catch (error) {
            console.error('Error creating link token:', error);
            throw new Error('Failed to create link token');
        }
    }
    static async exchangePublicToken(publicToken, userId, metadata) {
        try {
            const response = await plaidClient.itemPublicTokenExchange({
                public_token: publicToken,
            });
            const accessToken = response.data.access_token;
            const itemId = response.data.item_id;
            const accountsResponse = await plaidClient.accountsGet({
                access_token: accessToken,
            });
            const bankAccounts = [];
            for (const account of accountsResponse.data.accounts) {
                const bankAccount = await prisma.bankAccount.create({
                    data: {
                        userId,
                        plaidItemId: itemId,
                        plaidAccessToken: accessToken,
                        institutionName: metadata.institution.name,
                        accountName: account.name,
                        accountType: account.type,
                        accountId: account.account_id,
                    },
                });
                bankAccounts.push(bankAccount);
            }
            return bankAccounts;
        }
        catch (error) {
            console.error('Error exchanging public token:', error);
            throw new Error('Failed to exchange public token');
        }
    }
    static async getTransactions(accessToken, startDate, endDate) {
        try {
            const response = await plaidClient.transactionsGet({
                access_token: accessToken,
                start_date: startDate,
                end_date: endDate,
            });
            return response.data.transactions;
        }
        catch (error) {
            console.error('Error fetching transactions:', error);
            throw new Error('Failed to fetch transactions');
        }
    }
    static async syncTransactions(bankAccountId) {
        try {
            const bankAccount = await prisma.bankAccount.findUnique({
                where: { id: bankAccountId },
            });
            if (!bankAccount) {
                throw new Error('Bank account not found');
            }
            const endDate = new Date();
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - 30);
            const transactions = await this.getTransactions(bankAccount.plaidAccessToken, startDate, endDate);
            const storedTransactions = [];
            for (const transaction of transactions) {
                const existingTransaction = await prisma.transaction.findUnique({
                    where: { plaidTransactionId: transaction.transaction_id },
                });
                if (!existingTransaction) {
                    const storedTransaction = await prisma.transaction.create({
                        data: {
                            bankAccountId,
                            plaidTransactionId: transaction.transaction_id,
                            amount: Math.abs(transaction.amount),
                            date: new Date(transaction.date),
                            merchantName: transaction.merchant_name || transaction.name,
                            category: transaction.category || [],
                            description: transaction.name,
                        },
                    });
                    storedTransactions.push(storedTransaction);
                }
            }
            return storedTransactions;
        }
        catch (error) {
            console.error('Error syncing transactions:', error);
            throw new Error('Failed to sync transactions');
        }
    }
    static async detectRecurringTransactions(userId) {
        try {
            const transactions = await prisma.transaction.findMany({
                where: {
                    bankAccount: {
                        userId,
                    },
                },
                orderBy: {
                    date: 'desc',
                },
            });
            const transactionGroups = new Map();
            for (const transaction of transactions) {
                if (transaction.merchantName) {
                    const key = `${transaction.merchantName}_${transaction.amount}`;
                    if (!transactionGroups.has(key)) {
                        transactionGroups.set(key, []);
                    }
                    transactionGroups.get(key).push(transaction);
                }
            }
            const recurringPatterns = [];
            for (const [key, group] of transactionGroups) {
                if (group.length >= 2) {
                    group.sort((a, b) => a.date.getTime() - b.date.getTime());
                    const intervals = [];
                    for (let i = 1; i < group.length; i++) {
                        const interval = group[i].date.getTime() - group[i - 1].date.getTime();
                        intervals.push(interval);
                    }
                    const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
                    const isConsistent = intervals.every(interval => Math.abs(interval - avgInterval) <= 3 * 24 * 60 * 60 * 1000);
                    if (isConsistent && avgInterval > 0) {
                        const frequency = this.determineFrequency(avgInterval);
                        const confidence = Math.min(group.length / 10, 1);
                        recurringPatterns.push({
                            merchantName: group[0].merchantName,
                            amount: group[0].amount,
                            frequency,
                            confidence,
                            lastTransaction: group[group.length - 1].date,
                            transactionCount: group.length,
                            transactions: group,
                        });
                    }
                }
            }
            return recurringPatterns;
        }
        catch (error) {
            console.error('Error detecting recurring transactions:', error);
            throw new Error('Failed to detect recurring transactions');
        }
    }
    static determineFrequency(intervalMs) {
        const days = intervalMs / (24 * 60 * 60 * 1000);
        if (days <= 1)
            return 'daily';
        if (days <= 7)
            return 'weekly';
        if (days <= 31)
            return 'monthly';
        if (days <= 93)
            return 'quarterly';
        if (days <= 186)
            return 'biannually';
        return 'yearly';
    }
}
exports.PlaidService = PlaidService;
//# sourceMappingURL=plaidService.js.map