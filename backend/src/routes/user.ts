import { Router } from 'express';
import { userController } from '../controllers/userController';
import { authenticateToken } from '../middleware/auth';
import { validateRequest } from '../utils/validation';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// Routes
router.get('/profile', userController.getProfile);
router.put('/profile', validateRequest({ required: [] }), userController.updateProfile);
router.get('/settings', userController.getSettings);
router.put('/settings', validateRequest({ required: [] }), userController.updateSettings);
router.delete('/account', userController.deleteAccount);

export default router;
