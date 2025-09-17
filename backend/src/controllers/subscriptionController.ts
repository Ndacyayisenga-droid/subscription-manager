import { Request, Response } from 'express';
import { SubscriptionService } from '../services/subscriptionService';

export const subscriptionController = {
  async getSubscriptions(req: Request, res: Response) {
    try {
      const subscriptions = await SubscriptionService.getUserSubscriptions(req.user!.id);

      res.json({
        success: true,
        data: subscriptions,
      });
    } catch (error) {
      console.error('Get subscriptions error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to get subscriptions',
          code: 'GET_SUBSCRIPTIONS_ERROR',
        },
      });
    }
  },

  async getActiveSubscriptions(req: Request, res: Response) {
    try {
      const subscriptions = await SubscriptionService.getActiveSubscriptions(req.user!.id);

      res.json({
        success: true,
        data: subscriptions,
      });
    } catch (error) {
      console.error('Get active subscriptions error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to get active subscriptions',
          code: 'GET_ACTIVE_SUBSCRIPTIONS_ERROR',
        },
      });
    }
  },

  async getUpcomingCharges(req: Request, res: Response) {
    try {
      const daysAhead = parseInt(req.query.days as string) || 7;
      const upcomingCharges = await SubscriptionService.getUpcomingCharges(req.user!.id, daysAhead);

      res.json({
        success: true,
        data: upcomingCharges,
      });
    } catch (error) {
      console.error('Get upcoming charges error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to get upcoming charges',
          code: 'GET_UPCOMING_CHARGES_ERROR',
        },
      });
    }
  },

  async getMonthlyCost(req: Request, res: Response) {
    try {
      const monthlyCost = await SubscriptionService.getMonthlyCost(req.user!.id);

      res.json({
        success: true,
        data: { monthlyCost },
      });
    } catch (error) {
      console.error('Get monthly cost error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to get monthly cost',
          code: 'GET_MONTHLY_COST_ERROR',
        },
      });
    }
  },

  async detectSubscriptions(req: Request, res: Response) {
    try {
      const newSubscriptions = await SubscriptionService.detectAndCreateSubscriptions(req.user!.id);

      res.json({
        success: true,
        data: {
          newSubscriptions: newSubscriptions.length,
          subscriptions: newSubscriptions,
        },
      });
    } catch (error) {
      console.error('Detect subscriptions error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to detect subscriptions',
          code: 'DETECT_SUBSCRIPTIONS_ERROR',
        },
      });
    }
  },

  async updateSubscription(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      const subscription = await SubscriptionService.updateSubscription(id, req.user!.id, updateData);

      res.json({
        success: true,
        data: subscription,
      });
    } catch (error) {
      console.error('Update subscription error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to update subscription',
          code: 'UPDATE_SUBSCRIPTION_ERROR',
        },
      });
    }
  },

  async cancelSubscription(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const subscription = await SubscriptionService.cancelSubscription(id, req.user!.id);

      res.json({
        success: true,
        data: subscription,
        message: 'Subscription cancelled successfully',
      });
    } catch (error) {
      console.error('Cancel subscription error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to cancel subscription',
          code: 'CANCEL_SUBSCRIPTION_ERROR',
        },
      });
    }
  },
};
