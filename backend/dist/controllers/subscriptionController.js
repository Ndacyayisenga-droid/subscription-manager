"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.subscriptionController = void 0;
const subscriptionService_1 = require("../services/subscriptionService");
exports.subscriptionController = {
    async getSubscriptions(req, res) {
        try {
            const subscriptions = await subscriptionService_1.SubscriptionService.getUserSubscriptions(req.user.id);
            res.json({
                success: true,
                data: subscriptions,
            });
        }
        catch (error) {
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
    async getActiveSubscriptions(req, res) {
        try {
            const subscriptions = await subscriptionService_1.SubscriptionService.getActiveSubscriptions(req.user.id);
            res.json({
                success: true,
                data: subscriptions,
            });
        }
        catch (error) {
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
    async getUpcomingCharges(req, res) {
        try {
            const daysAhead = parseInt(req.query.days) || 7;
            const upcomingCharges = await subscriptionService_1.SubscriptionService.getUpcomingCharges(req.user.id, daysAhead);
            res.json({
                success: true,
                data: upcomingCharges,
            });
        }
        catch (error) {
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
    async getMonthlyCost(req, res) {
        try {
            const monthlyCost = await subscriptionService_1.SubscriptionService.getMonthlyCost(req.user.id);
            res.json({
                success: true,
                data: { monthlyCost },
            });
        }
        catch (error) {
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
    async detectSubscriptions(req, res) {
        try {
            const newSubscriptions = await subscriptionService_1.SubscriptionService.detectAndCreateSubscriptions(req.user.id);
            res.json({
                success: true,
                data: {
                    newSubscriptions: newSubscriptions.length,
                    subscriptions: newSubscriptions,
                },
            });
        }
        catch (error) {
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
    async updateSubscription(req, res) {
        try {
            const { id } = req.params;
            const updateData = req.body;
            const subscription = await subscriptionService_1.SubscriptionService.updateSubscription(id, req.user.id, updateData);
            res.json({
                success: true,
                data: subscription,
            });
        }
        catch (error) {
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
    async cancelSubscription(req, res) {
        try {
            const { id } = req.params;
            const subscription = await subscriptionService_1.SubscriptionService.cancelSubscription(id, req.user.id);
            res.json({
                success: true,
                data: subscription,
                message: 'Subscription cancelled successfully',
            });
        }
        catch (error) {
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
//# sourceMappingURL=subscriptionController.js.map