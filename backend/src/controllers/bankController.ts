import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { PlaidService } from '../services/plaidService';
import { PlaidExchangeTokenRequest } from '../types';

const prisma = new PrismaClient();

export const bankController = {
  async createLinkToken(req: Request, res: Response) {
    try {
      const linkTokenData = await PlaidService.createLinkToken(req.user!.id);

      res.json({
        success: true,
        data: {
          link_token: linkTokenData.link_token,
          expiration: linkTokenData.expiration,
        },
      });
    } catch (error) {
      console.error('Create link token error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to create link token',
          code: 'LINK_TOKEN_ERROR',
        },
      });
    }
  },

  async exchangeToken(req: Request, res: Response) {
    try {
      const { public_token, metadata }: PlaidExchangeTokenRequest = req.body;

      const bankAccounts = await PlaidService.exchangePublicToken(
        public_token,
        req.user!.id,
        metadata
      );

      res.json({
        success: true,
        data: bankAccounts,
      });
    } catch (error) {
      console.error('Exchange token error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to exchange token',
          code: 'EXCHANGE_TOKEN_ERROR',
        },
      });
    }
  },

  async getBankAccounts(req: Request, res: Response) {
    try {
      const bankAccounts = await prisma.bankAccount.findMany({
        where: {
          userId: req.user!.id,
          isActive: true,
        },
        select: {
          id: true,
          institutionName: true,
          accountName: true,
          accountType: true,
          createdAt: true,
        },
      });

      res.json({
        success: true,
        data: bankAccounts,
      });
    } catch (error) {
      console.error('Get bank accounts error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to get bank accounts',
          code: 'GET_ACCOUNTS_ERROR',
        },
      });
    }
  },

  async syncTransactions(req: Request, res: Response) {
    try {
      const { accountId } = req.params;

      // Verify the account belongs to the user
      const bankAccount = await prisma.bankAccount.findFirst({
        where: {
          id: accountId,
          userId: req.user!.id,
        },
      });

      if (!bankAccount) {
        return res.status(404).json({
          success: false,
          error: {
            message: 'Bank account not found',
            code: 'ACCOUNT_NOT_FOUND',
          },
        });
      }

      const newTransactions = await PlaidService.syncTransactions(accountId);

      res.json({
        success: true,
        data: {
          newTransactions: newTransactions.length,
          transactions: newTransactions,
        },
      });
    } catch (error) {
      console.error('Sync transactions error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to sync transactions',
          code: 'SYNC_ERROR',
        },
      });
    }
  },

  async removeBankAccount(req: Request, res: Response) {
    try {
      const { accountId } = req.params;

      // Verify the account belongs to the user
      const bankAccount = await prisma.bankAccount.findFirst({
        where: {
          id: accountId,
          userId: req.user!.id,
        },
      });

      if (!bankAccount) {
        return res.status(404).json({
          success: false,
          error: {
            message: 'Bank account not found',
            code: 'ACCOUNT_NOT_FOUND',
          },
        });
      }

      // Mark as inactive instead of deleting to preserve transaction history
      await prisma.bankAccount.update({
        where: { id: accountId },
        data: { isActive: false },
      });

      res.json({
        success: true,
        message: 'Bank account removed successfully',
      });
    } catch (error) {
      console.error('Remove bank account error:', error);
      res.status(500).json({
        success: false,
        error: {
          message: 'Failed to remove bank account',
          code: 'REMOVE_ACCOUNT_ERROR',
        },
      });
    }
  },
};
