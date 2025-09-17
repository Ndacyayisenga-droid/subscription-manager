"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = require("../controllers/userController");
const auth_1 = require("../middleware/auth");
const validation_1 = require("../utils/validation");
const router = (0, express_1.Router)();
router.use(auth_1.authenticateToken);
router.get('/profile', userController_1.userController.getProfile);
router.put('/profile', (0, validation_1.validateRequest)({ required: [] }), userController_1.userController.updateProfile);
router.get('/settings', userController_1.userController.getSettings);
router.put('/settings', (0, validation_1.validateRequest)({ required: [] }), userController_1.userController.updateSettings);
router.delete('/account', userController_1.userController.deleteAccount);
exports.default = router;
//# sourceMappingURL=user.js.map