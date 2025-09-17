"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const client_1 = require("@prisma/client");
const jwt_1 = require("../utils/jwt");
const prisma = new client_1.PrismaClient();
exports.authController = {
    async register(req, res) {
        try {
            const { email, password, name } = req.body;
            const existingUser = await prisma.user.findUnique({
                where: { email },
            });
            if (existingUser) {
                return res.status(400).json({
                    success: false,
                    error: {
                        message: 'User already exists with this email',
                        code: 'USER_EXISTS',
                    },
                });
            }
            const hashedPassword = await bcryptjs_1.default.hash(password, 12);
            const user = await prisma.user.create({
                data: {
                    email,
                    password: hashedPassword,
                    name,
                    provider: 'email',
                },
                select: {
                    id: true,
                    email: true,
                    name: true,
                    avatar: true,
                    provider: true,
                    createdAt: true,
                    updatedAt: true,
                },
            });
            await prisma.userSettings.create({
                data: {
                    userId: user.id,
                },
            });
            const token = (0, jwt_1.generateToken)(user.id, user.email);
            const response = {
                user,
                token,
            };
            res.status(201).json({
                success: true,
                data: response,
            });
        }
        catch (error) {
            console.error('Registration error:', error);
            res.status(500).json({
                success: false,
                error: {
                    message: 'Registration failed',
                    code: 'REGISTRATION_ERROR',
                },
            });
        }
    },
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const user = await prisma.user.findUnique({
                where: { email },
            });
            if (!user || !user.password) {
                return res.status(401).json({
                    success: false,
                    error: {
                        message: 'Invalid credentials',
                        code: 'INVALID_CREDENTIALS',
                    },
                });
            }
            const isValidPassword = await bcryptjs_1.default.compare(password, user.password);
            if (!isValidPassword) {
                return res.status(401).json({
                    success: false,
                    error: {
                        message: 'Invalid credentials',
                        code: 'INVALID_CREDENTIALS',
                    },
                });
            }
            const token = (0, jwt_1.generateToken)(user.id, user.email);
            const response = {
                user: {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    avatar: user.avatar,
                    provider: user.provider,
                    createdAt: user.createdAt,
                    updatedAt: user.updatedAt,
                },
                token,
            };
            res.json({
                success: true,
                data: response,
            });
        }
        catch (error) {
            console.error('Login error:', error);
            res.status(500).json({
                success: false,
                error: {
                    message: 'Login failed',
                    code: 'LOGIN_ERROR',
                },
            });
        }
    },
    async googleAuth(req, res) {
        try {
            const { email, name, avatar, googleId } = req.body;
            let user = await prisma.user.findUnique({
                where: { email },
            });
            if (user) {
                if (user.provider !== 'google') {
                    user = await prisma.user.update({
                        where: { id: user.id },
                        data: {
                            provider: 'google',
                            avatar,
                        },
                        select: {
                            id: true,
                            email: true,
                            name: true,
                            avatar: true,
                            provider: true,
                            createdAt: true,
                            updatedAt: true,
                        },
                    });
                }
            }
            else {
                user = await prisma.user.create({
                    data: {
                        email,
                        name,
                        avatar,
                        provider: 'google',
                    },
                    select: {
                        id: true,
                        email: true,
                        name: true,
                        avatar: true,
                        provider: true,
                        createdAt: true,
                        updatedAt: true,
                    },
                });
                await prisma.userSettings.create({
                    data: {
                        userId: user.id,
                    },
                });
            }
            const token = (0, jwt_1.generateToken)(user.id, user.email);
            const response = {
                user,
                token,
            };
            res.json({
                success: true,
                data: response,
            });
        }
        catch (error) {
            console.error('Google auth error:', error);
            res.status(500).json({
                success: false,
                error: {
                    message: 'Google authentication failed',
                    code: 'GOOGLE_AUTH_ERROR',
                },
            });
        }
    },
    async refreshToken(req, res) {
        try {
            const { token } = req.body;
            if (!token) {
                return res.status(400).json({
                    success: false,
                    error: {
                        message: 'Token required',
                        code: 'MISSING_TOKEN',
                    },
                });
            }
            const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
            const user = await prisma.user.findUnique({
                where: { id: decoded.userId },
                select: {
                    id: true,
                    email: true,
                    name: true,
                    avatar: true,
                    provider: true,
                    createdAt: true,
                    updatedAt: true,
                },
            });
            if (!user) {
                return res.status(401).json({
                    success: false,
                    error: {
                        message: 'User not found',
                        code: 'USER_NOT_FOUND',
                    },
                });
            }
            const newToken = (0, jwt_1.generateToken)(user.id, user.email);
            const response = {
                user,
                token: newToken,
            };
            res.json({
                success: true,
                data: response,
            });
        }
        catch (error) {
            res.status(401).json({
                success: false,
                error: {
                    message: 'Invalid token',
                    code: 'INVALID_TOKEN',
                },
            });
        }
    },
    async logout(req, res) {
        res.json({
            success: true,
            message: 'Logged out successfully',
        });
    },
};
//# sourceMappingURL=authController.js.map