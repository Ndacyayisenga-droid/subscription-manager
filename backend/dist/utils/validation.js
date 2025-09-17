"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = exports.validateRequired = exports.validatePassword = exports.validateEmail = void 0;
const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};
exports.validateEmail = validateEmail;
const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
};
exports.validatePassword = validatePassword;
const validateRequired = (fields, body) => {
    const missing = fields.filter(field => !body[field]);
    if (missing.length > 0) {
        throw new Error(`Missing required fields: ${missing.join(', ')}`);
    }
};
exports.validateRequired = validateRequired;
const validateRequest = (schema) => {
    return (req, res, next) => {
        try {
            (0, exports.validateRequired)(schema.required || [], req.body);
            if (schema.email && req.body.email && !(0, exports.validateEmail)(req.body.email)) {
                throw new Error('Invalid email format');
            }
            if (schema.password && req.body.password && !(0, exports.validatePassword)(req.body.password)) {
                throw new Error('Password must be at least 8 characters with uppercase, lowercase, and number');
            }
            next();
        }
        catch (error) {
            res.status(400).json({
                success: false,
                error: {
                    message: error instanceof Error ? error.message : 'Validation failed',
                    code: 'VALIDATION_ERROR',
                },
            });
        }
    };
};
exports.validateRequest = validateRequest;
//# sourceMappingURL=validation.js.map