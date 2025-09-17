"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bankController = void 0;
const client_1 = require("@prisma/client");
const plaidService_1 = require("../services/plaidService");
const prisma = new client_1.PrismaClient();
exports.bankController = {
    async createLinkToken(req, res) {
        try {
            const linkTokenData = await plaidService_1.PlaidService.createLinkToken(req.user.id);
            res.json({
                success: true,
                data: {
                    link_token: linkTokenData.link_token,
                    expiration: linkTokenData.expiration,
                },
            });
        }
        catch (error) {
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
    async exchangeToken(req, res) {
        try {
            const { public_token, metadata } = req.body;
            const bankAccounts = await plaidService_1.PlaidService.exchangePublicToken(public_token, req.user.id, metadata);
            res.json({
                success: true,
                data: bankAccounts,
            });
        }
        catch (error) {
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
    async getBankAccounts(req, res) {
        try {
            const bankAccounts = await prisma.bankAccount.findMany({
                where: {
                    userId: req.user.id,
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
        }
        catch (error) {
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
    async syncTransactions(req, res) {
        try {
            const { accountId } = req.params;
            const bankAccount = await prisma.bankAccount.findFirst({
                where: {
                    id: accountId,
                    userId: req.user.id,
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
            const newTransactions = await plaidService_1.PlaidService.syncTransactions(accountId);
            res.json({
                success: true,
                data: {
                    newTransactions: newTransactions.length,
                    transactions: newTransactions,
                },
            });
        }
        catch (error) {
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
    async removeBankAccount(req, res) {
        try {
            const { accountId } = req.params;
            const bankAccount = await prisma.bankAccount.findFirst({
                where: {
                    id: accountId,
                    userId: req.user.id,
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
            await prisma.bankAccount.update({
                where: { id: accountId },
                data: { isActive: false },
            });
            res.json({
                success: true,
                message: 'Bank account removed successfully',
            });
        }
        catch (error) {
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
//# sourceMappingURL=bankController.js.map