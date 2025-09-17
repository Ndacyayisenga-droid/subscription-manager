import { PrismaClient } from '@prisma/client';
import sgMail from '@sendgrid/mail';
import { CreateNotificationRequest } from '../types';

const prisma = new PrismaClient();

// Initialize SendGrid
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

export class NotificationService {
  static async createNotification(notificationData: CreateNotificationRequest) {
    try {
      // Create in-app notification
      const notification = await prisma.notification.create({
        data: notificationData,
      });

      // Send email notification if user has email notifications enabled
      const userSettings = await prisma.userSettings.findUnique({
        where: { userId: notificationData.userId },
        include: {
          user: {
            select: { email: true, name: true },
          },
        },
      });

      if (userSettings?.emailNotifications && process.env.SENDGRID_API_KEY) {
        await this.sendEmailNotification(notificationData, userSettings.user.email, userSettings.user.name);
      }

      return notification;
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new Error('Failed to create notification');
    }
  }

  static async getUserNotifications(userId: string, limit: number = 50) {
    try {
      const notifications = await prisma.notification.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
        take: limit,
      });

      return notifications;
    } catch (error) {
      console.error('Error getting user notifications:', error);
      throw new Error('Failed to get notifications');
    }
  }

  static async markAsRead(notificationId: string, userId: string) {
    try {
      const notification = await prisma.notification.updateMany({
        where: {
          id: notificationId,
          userId,
        },
        data: { isRead: true },
      });

      return notification;
    } catch (error) {
      console.error('Error marking notification as read:', error);
      throw new Error('Failed to mark notification as read');
    }
  }

  static async markAllAsRead(userId: string) {
    try {
      const result = await prisma.notification.updateMany({
        where: {
          userId,
          isRead: false,
        },
        data: { isRead: true },
      });

      return result;
    } catch (error) {
      console.error('Error marking all notifications as read:', error);
      throw new Error('Failed to mark all notifications as read');
    }
  }

  static async getUnreadCount(userId: string) {
    try {
      const count = await prisma.notification.count({
        where: {
          userId,
          isRead: false,
        },
      });

      return count;
    } catch (error) {
      console.error('Error getting unread count:', error);
      throw new Error('Failed to get unread count');
    }
  }

  static async sendUpcomingChargeAlerts() {
    try {
      // Get all users with upcoming charge alerts enabled
      const users = await prisma.userSettings.findMany({
        where: {
          upcomingChargeAlerts: true,
        },
        include: {
          user: {
            select: { id: true, email: true, name: true },
          },
        },
      });

      for (const userSetting of users) {
        // Get upcoming charges for the next 3 days
        const upcomingCharges = await prisma.subscription.findMany({
          where: {
            userId: userSetting.userId,
            isActive: true,
            nextBillingDate: {
              lte: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
              gte: new Date(),
            },
          },
        });

        if (upcomingCharges.length > 0) {
          const totalAmount = upcomingCharges.reduce((sum, sub) => sum + Number(sub.amount), 0);
          
          await this.createNotification({
            userId: userSetting.userId,
            type: 'upcoming_charge',
            title: 'Upcoming Subscription Charges',
            message: `You have ${upcomingCharges.length} subscription(s) charging soon, totaling $${totalAmount.toFixed(2)}`,
            metadata: {
              charges: upcomingCharges,
              totalAmount,
            },
          });
        }
      }
    } catch (error) {
      console.error('Error sending upcoming charge alerts:', error);
    }
  }

  static async sendWeeklyDigest() {
    try {
      // Get all users with weekly digest enabled
      const users = await prisma.userSettings.findMany({
        where: {
          weeklyDigest: true,
        },
        include: {
          user: {
            select: { id: true, email: true, name: true },
          },
        },
      });

      for (const userSetting of users) {
        // Get subscription stats for the week
        const activeSubscriptions = await prisma.subscription.count({
          where: {
            userId: userSetting.userId,
            isActive: true,
          },
        });

        const monthlyCost = await this.calculateMonthlyCost(userSetting.userId);
        
        const newSubscriptions = await prisma.subscription.count({
          where: {
            userId: userSetting.userId,
            isActive: true,
            createdAt: {
              gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Last 7 days
            },
          },
        });

        await this.createNotification({
          userId: userSetting.userId,
          type: 'weekly_digest',
          title: 'Weekly Subscription Summary',
          message: `You have ${activeSubscriptions} active subscriptions costing $${monthlyCost}/month. ${newSubscriptions} new subscription(s) detected this week.`,
          metadata: {
            activeSubscriptions,
            monthlyCost,
            newSubscriptions,
          },
        });
      }
    } catch (error) {
      console.error('Error sending weekly digest:', error);
    }
  }

  private static async sendEmailNotification(
    notificationData: CreateNotificationRequest,
    userEmail: string,
    userName?: string
  ) {
    try {
      const msg = {
        to: userEmail,
        from: process.env.FROM_EMAIL!,
        subject: notificationData.title,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333;">${notificationData.title}</h2>
            <p style="color: #666; font-size: 16px;">${notificationData.message}</p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="color: #999; font-size: 12px;">
              This is an automated message from Subscription Manager.
            </p>
          </div>
        `,
      };

      await sgMail.send(msg);
    } catch (error) {
      console.error('Error sending email notification:', error);
      // Don't throw error to avoid breaking the notification creation
    }
  }

  private static async calculateMonthlyCost(userId: string): Promise<number> {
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
          monthlyCost += Number(subscription.amount) * 30;
          break;
        case 'weekly':
          monthlyCost += Number(subscription.amount) * 4.33;
          break;
        case 'monthly':
          monthlyCost += Number(subscription.amount);
          break;
        case 'quarterly':
          monthlyCost += Number(subscription.amount) / 3;
          break;
        case 'biannually':
          monthlyCost += Number(subscription.amount) / 6;
          break;
        case 'yearly':
          monthlyCost += Number(subscription.amount) / 12;
          break;
      }
    }

    return Math.round(monthlyCost * 100) / 100;
  }
}
