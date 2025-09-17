import { Router } from 'express';
import { authController } from '../controllers/authController';
import { validateRequest } from '../utils/validation';

const router = Router();

// Validation schemas
const registerSchema = {
  required: ['email', 'password'],
  email: true,
  password: true,
};

const loginSchema = {
  required: ['email', 'password'],
  email: true,
};

// Routes
router.post('/register', validateRequest(registerSchema), authController.register);
router.post('/login', validateRequest(loginSchema), authController.login);
router.post('/google', authController.googleAuth);
router.post('/refresh', authController.refreshToken);
router.post('/logout', authController.logout);

export default router;
