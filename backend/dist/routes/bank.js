"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const bankController_1 = require("../controllers/bankController");
const auth_1 = require("../middleware/auth");
const validation_1 = require("../utils/validation");
const router = (0, express_1.Router)();
router.use(auth_1.authenticateToken);
router.post('/link-token', bankController_1.bankController.createLinkToken);
router.post('/exchange-token', (0, validation_1.validateRequest)({ required: ['public_token', 'metadata'] }), bankController_1.bankController.exchangeToken);
router.get('/accounts', bankController_1.bankController.getBankAccounts);
router.post('/sync/:accountId', bankController_1.bankController.syncTransactions);
router.delete('/accounts/:accountId', bankController_1.bankController.removeBankAccount);
exports.default = router;
//# sourceMappingURL=bank.js.map