"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dashboardController = void 0;
const subscriptionService_1 = require("../services/subscriptionService");
exports.dashboardController = {
    async getDashboardStats(req, res) {
        try {
            const userId = req.user.id;
            const allSubscriptions = await subscriptionService_1.SubscriptionService.getUserSubscriptions(userId);
            const activeSubscriptions = await subscriptionService_1.SubscriptionService.getActiveSubscriptions(userId);
            const monthlyCost = await subscriptionService_1.SubscriptionService.getMonthlyCost(userId);
            const upcomingCharges = await subscriptionService_1.SubscriptionService.getUpcomingCharges(userId, 7);
            const stats = {
                totalSubscriptions: allSubscriptions.length,
                activeSubscriptions: activeSubscriptions.length,
                monthlyCost,
                upcomingCharges,
            };
            res.json({
                success: true,
                data: stats,
            });
        }
        catch (error) {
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
//# sourceMappingURL=dashboardController.js.map