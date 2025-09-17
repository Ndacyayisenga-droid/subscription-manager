import { Request, Response } from 'express';
export declare const notificationController: {
    getNotifications(req: Request, res: Response): Promise<void>;
    getUnreadCount(req: Request, res: Response): Promise<void>;
    markAsRead(req: Request, res: Response): Promise<void>;
    markAllAsRead(req: Request, res: Response): Promise<void>;
};
//# sourceMappingURL=notificationController.d.ts.map