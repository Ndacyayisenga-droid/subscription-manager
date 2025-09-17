"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const subscriptionController_1 = require("../controllers/subscriptionController");
const auth_1 = require("../middleware/auth");
const validation_1 = require("../utils/validation");
const router = (0, express_1.Router)();
router.use(auth_1.authenticateToken);
router.get('/', subscriptionController_1.subscriptionController.getSubscriptions);
router.get('/active', subscriptionController_1.subscriptionController.getActiveSubscriptions);
router.get('/upcoming', subscriptionController_1.subscriptionController.getUpcomingCharges);
router.get('/monthly-cost', subscriptionController_1.subscriptionController.getMonthlyCost);
router.post('/detect', subscriptionController_1.subscriptionController.detectSubscriptions);
router.put('/:id', (0, validation_1.validateRequest)({ required: [] }), subscriptionController_1.subscriptionController.updateSubscription);
router.delete('/:id', subscriptionController_1.subscriptionController.cancelSubscription);
exports.default = router;
//# sourceMappingURL=subscription.js.map