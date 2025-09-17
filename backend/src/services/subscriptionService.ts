import { PrismaClient } from '@prisma/client';
import { PlaidService } from './plaidService';
import { NotificationService } from './notificationService';
import { RecurringPattern } from '../types';

const prisma = new PrismaClient();

export class SubscriptionService {
  static async detectAndCreateSubscriptions(userId: string) {
    try {
      // Get recurring patterns from Plaid service
      const recurringPatterns = await PlaidService.detectRecurringTransactions(userId);

      const newSubscriptions = [];

      for (const pattern of recurringPatterns) {
        // Check if subscription already exists
        const existingSubscription = await prisma.subscription.findFirst({
          where: {
            userId,
            merchantName: pattern.merchantName,
            amount: pattern.amount,
            isActive: true,
          },
        });

        if (!existingSubscription && pattern.confidence > 0.7) {
          // Create new subscription
          const nextBillingDate = this.calculateNextBillingDate(
            pattern.lastTransaction,
            pattern.frequency
          );

          const subscription = await prisma.subscription.create({
            data: {
              userId,
              name: pattern.merchantName,
              merchantName: pattern.merchantName,
              amount: pattern.amount,
              frequency: pattern.frequency,
              nextBillingDate,
              canCancelOnline: false, // Default to false, can be updated later
              category: this.categorizeSubscription(pattern.merchantName),
            },
          });

          // Mark the most recent transaction as a subscription
          if (pattern.transactions.length > 0) {
            const latestTransaction = pattern.transactions[pattern.transactions.length - 1];
            await prisma.transaction.update({
              where: { id: latestTransaction.id },
              data: { isSubscription: true },
            });

            // Link subscription to transaction
            await prisma.subscription.update({
              where: { id: subscription.id },
              data: { transactionId: latestTransaction.id },
            });
          }

          newSubscriptions.push(subscription);

          // Send notification
          await NotificationService.createNotification({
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
    } catch (error) {
      console.error('Error detecting subscriptions:', error);
      throw new Error('Failed to detect subscriptions');
    }
  }

  static async getUserSubscriptions(userId: string) {
    try {
      const subscriptions = await prisma.subscription.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      });

      return subscriptions;
    } catch (error) {
      console.error('Error getting user subscriptions:', error);
      throw new Error('Failed to get subscriptions');
    }
  }

  static async getActiveSubscriptions(userId: string) {
    try {
      const subscriptions = await prisma.subscription.findMany({
        where: {
          userId,
          isActive: true,
        },
        orderBy: { nextBillingDate: 'asc' },
      });

      return subscriptions;
    } catch (error) {
      console.error('Error getting active subscriptions:', error);
      throw new Error('Failed to get active subscriptions');
    }
  }

  static async updateSubscription(subscriptionId: string, userId: string, updateData: any) {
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
    } catch (error) {
      console.error('Error updating subscription:', error);
      throw new Error('Failed to update subscription');
    }
  }

  static async cancelSubscription(subscriptionId: string, userId: string) {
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

      // Send notification
      await NotificationService.createNotification({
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
    } catch (error) {
      console.error('Error cancelling subscription:', error);
      throw new Error('Failed to cancel subscription');
    }
  }

  static async getUpcomingCharges(userId: string, daysAhead: number = 7) {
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
        daysUntilCharge: Math.ceil(
          (subscription.nextBillingDate!.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
        ),
      }));
    } catch (error) {
      console.error('Error getting upcoming charges:', error);
      throw new Error('Failed to get upcoming charges');
    }
  }

  static async getMonthlyCost(userId: string) {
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

      return Math.round(monthlyCost * 100) / 100; // Round to 2 decimal places
    } catch (error) {
      console.error('Error calculating monthly cost:', error);
      throw new Error('Failed to calculate monthly cost');
    }
  }

  private static calculateNextBillingDate(lastTransaction: Date, frequency: string): Date {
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

  private static categorizeSubscription(merchantName: string): string {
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
