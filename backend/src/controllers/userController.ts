import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const userController = {
  async getProfile(req: Request, res: Response) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user!.id },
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
        return res.status(404).json({
          success: false,
          error: {
            message: 'User not found',
            code: 'USER_NOT_FOUND',
          },
        });
      }

      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to get profile',
          code: 'PROFILE_ERROR',
        },
      });
    }
  },

  async updateProfile(req: Request, res: Response) {
    try {
      const { name, avatar } = req.body;
      const updateData: any = {};

      if (name !== undefined) updateData.name = name;
      if (avatar !== undefined) updateData.avatar = avatar;

      const user = await prisma.user.update({
        where: { id: req.user!.id },
        data: updateData,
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

      res.json({
        success: true,
        data: user,
      });
    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to update profile',
          code: 'UPDATE_PROFILE_ERROR',
        },
      });
    }
  },

  async getSettings(req: Request, res: Response) {
    try {
      const settings = await prisma.userSettings.findUnique({
        where: { userId: req.user!.id },
      });

      if (!settings) {
        // Create default settings if they don't exist
        const newSettings = await prisma.userSettings.create({
          data: { userId: req.user!.id },
        });
        return res.json({
          success: true,
          data: newSettings,
        });
      }

      res.json({
        success: true,
        data: settings,
      });
    } catch (error) {
      console.error('Get settings error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to get settings',
          code: 'SETTINGS_ERROR',
        },
      });
    }
  },

  async updateSettings(req: Request, res: Response) {
    try {
      const {
        emailNotifications,
        inAppNotifications,
        subscriptionAlerts,
        upcomingChargeAlerts,
        weeklyDigest,
      } = req.body;

      const updateData: any = {};
      if (emailNotifications !== undefined) updateData.emailNotifications = emailNotifications;
      if (inAppNotifications !== undefined) updateData.inAppNotifications = inAppNotifications;
      if (subscriptionAlerts !== undefined) updateData.subscriptionAlerts = subscriptionAlerts;
      if (upcomingChargeAlerts !== undefined) updateData.upcomingChargeAlerts = upcomingChargeAlerts;
      if (weeklyDigest !== undefined) updateData.weeklyDigest = weeklyDigest;

      const settings = await prisma.userSettings.upsert({
        where: { userId: req.user!.id },
        update: updateData,
        create: {
          userId: req.user!.id,
          ...updateData,
        },
      });

      res.json({
        success: true,
        data: settings,
      });
    } catch (error) {
      console.error('Update settings error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to update settings',
          code: 'UPDATE_SETTINGS_ERROR',
        },
      });
    }
  },

  async deleteAccount(req: Request, res: Response) {
    try {
      // Delete user and all related data (cascade will handle related records)
      await prisma.user.delete({
        where: { id: req.user!.id },
      });

      res.json({
        success: true,
        message: 'Account deleted successfully',
      });
    } catch (error) {
      console.error('Delete account error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to delete account',
          code: 'DELETE_ACCOUNT_ERROR',
        },
      });
    }
  },
};
