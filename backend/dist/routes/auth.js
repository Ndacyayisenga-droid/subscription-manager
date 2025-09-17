"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const validation_1 = require("../utils/validation");
const router = (0, express_1.Router)();
const registerSchema = {
    required: ['email', 'password'],
    email: true,
    password: true,
};
const loginSchema = {
    required: ['email', 'password'],
    email: true,
};
router.post('/register', (0, validation_1.validateRequest)(registerSchema), authController_1.authController.register);
router.post('/login', (0, validation_1.validateRequest)(loginSchema), authController_1.authController.login);
router.post('/google', authController_1.authController.googleAuth);
router.post('/refresh', authController_1.authController.refreshToken);
router.post('/logout', authController_1.authController.logout);
exports.default = router;
//# sourceMappingURL=auth.js.map