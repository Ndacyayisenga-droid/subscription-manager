import { Router } from 'express';
import { bankController } from '../controllers/bankController';
import { authenticateToken } from '../middleware/auth';
import { validateRequest } from '../utils/validation';

const router = Router();

// All routes require authentication
router.use(authenticateToken);

// Routes
router.post('/link-token', bankController.createLinkToken);
router.post('/exchange-token', validateRequest({ required: ['public_token', 'metadata'] }), bankController.exchangeToken);
router.get('/accounts', bankController.getBankAccounts);
router.post('/sync/:accountId', bankController.syncTransactions);
router.delete('/accounts/:accountId', bankController.removeBankAccount);

export default router;
