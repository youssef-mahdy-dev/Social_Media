import type { NextFunction, Request, Response } from "express";
export interface IError extends Error {
    statusCode: number;
}
export declare class ApplicationException extends Error {
    statusCode: number;
    constructor(message: string, statusCode?: number, options?: ErrorOptions);
}
export declare class BadRequestException extends ApplicationException {
    constructor(message: string, options?: ErrorOptions);
}
export declare class NotFoundException extends ApplicationException {
    constructor(message: string, options?: ErrorOptions);
}
export declare class ConflictException extends ApplicationException {
    constructor(message: string, options?: ErrorOptions);
}
export declare class UnauthorizedException extends ApplicationException {
    constructor(message: string, options?: ErrorOptions);
}
export declare class ForbiddenException extends ApplicationException {
    constructor(message: string, options?: ErrorOptions);
}
export declare const globalErrorHandler: (err: IError, req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>>;
//# sourceMappingURL=error.response.d.ts.map