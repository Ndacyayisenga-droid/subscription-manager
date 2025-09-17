import { CreateNotificationRequest } from '../types';
export declare class NotificationService {
    static createNotification(notificationData: CreateNotificationRequest): Promise<{
        userId: string;
        id: string;
        createdAt: Date;
        metadata: string | null;
        type: string;
        title: string;
        message: string;
        isRead: boolean;
    }>;
    static getUserNotifications(userId: string, limit?: number): Promise<{
        userId: string;
        id: string;
        createdAt: Date;
        metadata: string | null;
        type: string;
        title: string;
        message: string;
        isRead: boolean;
    }[]>;
    static markAsRead(notificationId: string, userId: string): Promise<import(".prisma/client").Prisma.BatchPayload>;
    static markAllAsRead(userId: string): Promise<import(".prisma/client").Prisma.BatchPayload>;
    static getUnreadCount(userId: string): Promise<number>;
    static sendUpcomingChargeAlerts(): Promise<void>;
    static sendWeeklyDigest(): Promise<void>;
    private static sendEmailNotification;
    private static calculateMonthlyCost;
}
//# sourceMappingURL=notificationService.d.ts.map