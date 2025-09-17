import { Request, Response } from 'express';
import { NotificationService } from '../services/notificationService';

export const notificationController = {
  async getNotifications(req: Request, res: Response) {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const notifications = await NotificationService.getUserNotifications(req.user!.id, limit);

      res.json({
        success: true,
        data: notifications,
      });
    } catch (error) {
      console.error('Get notifications error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to get notifications',
          code: 'GET_NOTIFICATIONS_ERROR',
        },
      });
    }
  },

  async getUnreadCount(req: Request, res: Response) {
    try {
      const count = await NotificationService.getUnreadCount(req.user!.id);

      res.json({
        success: true,
        data: { unreadCount: count },
      });
    } catch (error) {
      console.error('Get unread count error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to get unread count',
          code: 'GET_UNREAD_COUNT_ERROR',
        },
      });
    }
  },

  async markAsRead(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await NotificationService.markAsRead(id, req.user!.id);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error('Mark as read error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to mark notification as read',
          code: 'MARK_AS_READ_ERROR',
        },
      });
    }
  },

  async markAllAsRead(req: Request, res: Response) {
    try {
      const result = await NotificationService.markAllAsRead(req.user!.id);

      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      console.error('Mark all as read error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to mark all notifications as read',
          code: 'MARK_ALL_AS_READ_ERROR',
        },
      });
    }
  },
};
