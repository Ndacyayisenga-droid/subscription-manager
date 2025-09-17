import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { generateToken } from '../utils/jwt';
import { CreateUserRequest, LoginRequest, AuthResponse } from '../types';

const prisma = new PrismaClient();

export const authController = {
  async register(req: Request, res: Response) {
    try {
      const { email, password, name }: CreateUserRequest = req.body;

      // Check if user already exists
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

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create user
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

      // Create default user settings
      await prisma.userSettings.create({
        data: {
          userId: user.id,
        },
      });

      // Generate token
      const token = generateToken(user.id, user.email);

      const response: AuthResponse = {
        user,
        token,
      };

      res.status(201).json({
        success: true,
        data: response,
      });
    } catch (error) {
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

  async login(req: Request, res: Response) {
    try {
      const { email, password }: LoginRequest = req.body;

      // Find user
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

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user.password);

      if (!isValidPassword) {
        return res.status(401).json({
          success: false,
          error: {
            message: 'Invalid credentials',
            code: 'INVALID_CREDENTIALS',
          },
        });
      }

      // Generate token
      const token = generateToken(user.id, user.email);

      const response: AuthResponse = {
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
    } catch (error) {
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

  async googleAuth(req: Request, res: Response) {
    try {
      const { email, name, avatar, googleId } = req.body;

      // Check if user exists
      let user = await prisma.user.findUnique({
        where: { email },
      });

      if (user) {
        // Update user if they're switching to Google auth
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
      } else {
        // Create new user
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

        // Create default user settings
        await prisma.userSettings.create({
          data: {
            userId: user.id,
          },
        });
      }

      // Generate token
      const token = generateToken(user.id, user.email);

      const response: AuthResponse = {
        user,
        token,
      };

      res.json({
        success: true,
        data: response,
      });
    } catch (error) {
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

  async refreshToken(req: Request, res: Response) {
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

      // Verify current token
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
      
      // Check if user still exists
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

      // Generate new token
      const newToken = generateToken(user.id, user.email);

      const response: AuthResponse = {
        user,
        token: newToken,
      };

      res.json({
        success: true,
        data: response,
      });
    } catch (error) {
      res.status(401).json({
        success: false,
        error: {
          message: 'Invalid token',
          code: 'INVALID_TOKEN',
        },
      });
    }
  },

  async logout(req: Request, res: Response) {
    // For JWT, logout is handled client-side by removing the token
    // In a more sophisticated setup, you might maintain a blacklist
    res.json({
      success: true,
      message: 'Logged out successfully',
    });
  },
};
