import { Request, Response } from 'express';
export declare const bankController: {
    createLinkToken(req: Request, res: Response): Promise<void>;
    exchangeToken(req: Request, res: Response): Promise<void>;
    getBankAccounts(req: Request, res: Response): Promise<void>;
    syncTransactions(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    removeBankAccount(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
};
//# sourceMappingURL=bankController.d.ts.map