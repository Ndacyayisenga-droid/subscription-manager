"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubscriptionService = void 0;
const client_1 = require("@prisma/client");
const plaidService_1 = require("./plaidService");
const notificationService_1 = require("./notificationService");
const prisma = new client_1.PrismaClient();
class SubscriptionService {
    static async detectAndCreateSubscriptions(userId) {
        try {
            const recurringPatterns = await plaidService_1.PlaidService.detectRecurringTransactions(userId);
            const newSubscriptions = [];
            for (const pattern of recurringPatterns) {
                const existingSubscription = await prisma.subscription.findFirst({
                    where: {
                        userId,
                        merchantName: pattern.merchantName,
                        amount: pattern.amount,
                        isActive: true,
                    },
                });
                if (!existingSubscription && pattern.confidence > 0.7) {
                    const nextBillingDate = this.calculateNextBillingDate(pattern.lastTransaction, pattern.frequency);
                    const subscription = await prisma.subscription.create({
                        data: {
                            userId,
                            name: pattern.merchantName,
                            merchantName: pattern.merchantName,
                            amount: pattern.amount,
                            frequency: pattern.frequency,
                            nextBillingDate,
                            canCancelOnline: false,
                            category: this.categorizeSubscription(pattern.merchantName),
                        },
                    });
                    if (pattern.transactions.length > 0) {
                        const latestTransaction = pattern.transactions[pattern.transactions.length - 1];
                        await prisma.transaction.update({
                            where: { id: latestTransaction.id },
                            data: { isSubscription: true },
                        });
                        await prisma.subscription.update({
                            where: { id: subscription.id },
                            data: { transactionId: latestTransaction.id },
                        });
                    }
                    newSubscriptions.push(subscription);
                    await notificationService_1.NotificationService.createNotification({
                        userId,
                        type: 'subscription_detected',
                        title: 'New Subscription Detected',
                        message: `We detected a new subscription: ${pattern.merchantName} ($${pattern.amount}/${pattern.frequency})`,
                        metadata: {
                            subscriptionId: subscription.id,
                            merchantName: pattern.merchantName,
                            amount: pattern.amount,
                            frequency: pattern.frequency,
                        },
                    });
                }
            }
            return newSubscriptions;
        }
        catch (error) {
            console.error('Error detecting subscriptions:', error);
            throw new Error('Failed to detect subscriptions');
        }
    }
    static async getUserSubscriptions(userId) {
        try {
            const subscriptions = await prisma.subscription.findMany({
                where: { userId },
                orderBy: { createdAt: 'desc' },
            });
            return subscriptions;
        }
        catch (error) {
            console.error('Error getting user subscriptions:', error);
            throw new Error('Failed to get subscriptions');
        }
    }
    static async getActiveSubscriptions(userId) {
        try {
            const subscriptions = await prisma.subscription.findMany({
                where: {
                    userId,
                    isActive: true,
                },
                orderBy: { nextBillingDate: 'asc' },
            });
            return subscriptions;
        }
        catch (error) {
            console.error('Error getting active subscriptions:', error);
            throw new Error('Failed to get active subscriptions');
        }
    }
    static async updateSubscription(subscriptionId, userId, updateData) {
        try {
            const subscription = await prisma.subscription.findFirst({
                where: {
                    id: subscriptionId,
                    userId,
                },
            });
            if (!subscription) {
                throw new Error('Subscription not found');
            }
            const updatedSubscription = await prisma.subscription.update({
                where: { id: subscriptionId },
                data: updateData,
            });
            return updatedSubscription;
        }
        catch (error) {
            console.error('Error updating subscription:', error);
            throw new Error('Failed to update subscription');
        }
    }
    static async cancelSubscription(subscriptionId, userId) {
        try {
            const subscription = await prisma.subscription.findFirst({
                where: {
                    id: subscriptionId,
                    userId,
                },
            });
            if (!subscription) {
                throw new Error('Subscription not found');
            }
            const updatedSubscription = await prisma.subscription.update({
                where: { id: subscriptionId },
                data: { isActive: false },
            });
            await notificationService_1.NotificationService.createNotification({
                userId,
                type: 'cancellation_success',
                title: 'Subscription Cancelled',
                message: `Your subscription to ${subscription.merchantName} has been cancelled.`,
                metadata: {
                    subscriptionId: subscription.id,
                    merchantName: subscription.merchantName,
                },
            });
            return updatedSubscription;
        }
        catch (error) {
            console.error('Error cancelling subscription:', error);
            throw new Error('Failed to cancel subscription');
        }
    }
    static async getUpcomingCharges(userId, daysAhead = 7) {
        try {
            const endDate = new Date();
            endDate.setDate(endDate.getDate() + daysAhead);
            const subscriptions = await prisma.subscription.findMany({
                where: {
                    userId,
                    isActive: true,
                    nextBillingDate: {
                        lte: endDate,
                        gte: new Date(),
                    },
                },
                orderBy: { nextBillingDate: 'asc' },
            });
            return subscriptions.map(subscription => ({
                subscription,
                daysUntilCharge: Math.ceil((subscription.nextBillingDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)),
            }));
        }
        catch (error) {
            console.error('Error getting upcoming charges:', error);
            throw new Error('Failed to get upcoming charges');
        }
    }
    static async getMonthlyCost(userId) {
        try {
            const subscriptions = await prisma.subscription.findMany({
                where: {
                    userId,
                    isActive: true,
                },
            });
            let monthlyCost = 0;
            for (const subscription of subscriptions) {
                switch (subscription.frequency) {
                    case 'daily':
                        monthlyCost += subscription.amount * 30;
                        break;
                    case 'weekly':
                        monthlyCost += subscription.amount * 4.33;
                        break;
                    case 'monthly':
                        monthlyCost += subscription.amount;
                        break;
                    case 'quarterly':
                        monthlyCost += subscription.amount / 3;
                        break;
                    case 'biannually':
                        monthlyCost += subscription.amount / 6;
                        break;
                    case 'yearly':
                        monthlyCost += subscription.amount / 12;
                        break;
                }
            }
            return Math.round(monthlyCost * 100) / 100;
        }
        catch (error) {
            console.error('Error calculating monthly cost:', error);
            throw new Error('Failed to calculate monthly cost');
        }
    }
    static calculateNextBillingDate(lastTransaction, frequency) {
        const nextDate = new Date(lastTransaction);
        switch (frequency) {
            case 'daily':
                nextDate.setDate(nextDate.getDate() + 1);
                break;
            case 'weekly':
                nextDate.setDate(nextDate.getDate() + 7);
                break;
            case 'monthly':
                nextDate.setMonth(nextDate.getMonth() + 1);
                break;
            case 'quarterly':
                nextDate.setMonth(nextDate.getMonth() + 3);
                break;
            case 'biannually':
                nextDate.setMonth(nextDate.getMonth() + 6);
                break;
            case 'yearly':
                nextDate.setFullYear(nextDate.getFullYear() + 1);
                break;
        }
        return nextDate;
    }
    static categorizeSubscription(merchantName) {
        const name = merchantName.toLowerCase();
        if (name.includes('netflix') || name.includes('hulu') || name.includes('disney') || name.includes('spotify')) {
            return 'Entertainment';
        }
        if (name.includes('gym') || name.includes('fitness') || name.includes('yoga')) {
            return 'Fitness';
        }
        if (name.includes('cloud') || name.includes('aws') || name.includes('google') || name.includes('microsoft')) {
            return 'Software';
        }
        if (name.includes('insurance') || name.includes('health')) {
            return 'Insurance';
        }
        if (name.includes('phone') || name.includes('mobile') || name.includes('verizon') || name.includes('att')) {
            return 'Telecommunications';
        }
        return 'Other';
    }
}
exports.SubscriptionService = SubscriptionService;
//# sourceMappingURL=subscriptionService.js.map