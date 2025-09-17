import { Request, Response } from 'express';
export declare const userController: {
    getProfile(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    updateProfile(req: Request, res: Response): Promise<void>;
    getSettings(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    updateSettings(req: Request, res: Response): Promise<void>;
    deleteAccount(req: Request, res: Response): Promise<void>;
};
//# sourceMappingURL=userController.d.ts.map