"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationController = void 0;
const notificationService_1 = require("../services/notificationService");
exports.notificationController = {
    async getNotifications(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 50;
            const notifications = await notificationService_1.NotificationService.getUserNotifications(req.user.id, limit);
            res.json({
                success: true,
                data: notifications,
            });
        }
        catch (error) {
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
    async getUnreadCount(req, res) {
        try {
            const count = await notificationService_1.NotificationService.getUnreadCount(req.user.id);
            res.json({
                success: true,
                data: { unreadCount: count },
            });
        }
        catch (error) {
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
    async markAsRead(req, res) {
        try {
            const { id } = req.params;
            const result = await notificationService_1.NotificationService.markAsRead(id, req.user.id);
            res.json({
                success: true,
                data: result,
            });
        }
        catch (error) {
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
    async markAllAsRead(req, res) {
        try {
            const result = await notificationService_1.NotificationService.markAllAsRead(req.user.id);
            res.json({
                success: true,
                data: result,
            });
        }
        catch (error) {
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
//# sourceMappingURL=notificationController.js.map