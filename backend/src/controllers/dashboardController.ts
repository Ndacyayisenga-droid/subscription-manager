import { Request, Response } from 'express';
import { SubscriptionService } from '../services/subscriptionService';
import { DashboardStats } from '../types';

export const dashboardController = {
  async getDashboardStats(req: Request, res: Response) {
    try {
      const userId = req.user!.id;

      // Get all subscriptions
      const allSubscriptions = await SubscriptionService.getUserSubscriptions(userId);
      const activeSubscriptions = await SubscriptionService.getActiveSubscriptions(userId);
      const monthlyCost = await SubscriptionService.getMonthlyCost(userId);
      const upcomingCharges = await SubscriptionService.getUpcomingCharges(userId, 7);

      const stats: DashboardStats = {
        totalSubscriptions: allSubscriptions.length,
        activeSubscriptions: activeSubscriptions.length,
        monthlyCost,
        upcomingCharges,
      };

      res.json({
        success: true,
        data: stats,
      });
    } catch (error) {
      console.error('Get dashboard stats error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to get dashboard stats',
          code: 'GET_DASHBOARD_STATS_ERROR',
        },
      });
    }
  },
};
