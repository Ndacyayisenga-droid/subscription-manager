import { Request, Response, NextFunction } from 'express';
export declare const validateEmail: (email: string) => boolean;
export declare const validatePassword: (password: string) => boolean;
export declare const validateRequired: (fields: string[], body: any) => void;
export declare const validateRequest: (schema: any) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=validation.d.ts.map