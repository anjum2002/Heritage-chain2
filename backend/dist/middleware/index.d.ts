import { Request, Response, NextFunction } from 'express';
export declare function requestLogger(req: Request, res: Response, next: NextFunction): void;
export declare function errorHandler(err: any, req: Request, res: Response, next: NextFunction): void;
export declare function validateWallet(wallet: string): boolean;
export declare class ApiError extends Error {
    statusCode: number;
    constructor(statusCode: number, message: string);
}
//# sourceMappingURL=index.d.ts.map