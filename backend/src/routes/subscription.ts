import { Router } from 'express';
import { subscriptionController } from '../controllers/subscriptionController';
import { authenticateToken } from '../middleware/auth';
import { validateRequest } from '../utils/validation';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// Routes
router.get('/', subscriptionController.getSubscriptions);
router.get('/active', subscriptionController.getActiveSubscriptions);
router.get('/upcoming', subscriptionController.getUpcomingCharges);
router.get('/monthly-cost', subscriptionController.getMonthlyCost);
router.post('/detect', subscriptionController.detectSubscriptions);
router.put('/:id', validateRequest({ required: [] }), subscriptionController.updateSubscription);
router.delete('/:id', subscriptionController.cancelSubscription);

export default router;
