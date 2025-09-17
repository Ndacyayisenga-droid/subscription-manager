import { Request, Response } from 'express';
export declare const subscriptionController: {
    getSubscriptions(req: Request, res: Response): Promise<void>;
    getActiveSubscriptions(req: Request, res: Response): Promise<void>;
    getUpcomingCharges(req: Request, res: Response): Promise<void>;
    getMonthlyCost(req: Request, res: Response): Promise<void>;
    detectSubscriptions(req: Request, res: Response): Promise<void>;
    updateSubscription(req: Request, res: Response): Promise<void>;
    cancelSubscription(req: Request, res: Response): Promise<void>;
};
//# sourceMappingURL=subscriptionController.d.ts.map