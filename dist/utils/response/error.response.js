// import type {
//   NextFunction,
//   Request,
//   Response,
// } from "express";
export class ApplicationException extends Error {
    statusCode;
    constructor(message, statusCode = 400, options) {
        super(message, options);
        this.statusCode = statusCode;
        this.name = this.constructor.name;
    }
}
export class BadRequestException extends ApplicationException {
    constructor(message, options) {
        super(message, 400, options);
    }
}
export class NotFoundException extends ApplicationException {
    constructor(message, options) {
        super(message, 404, options);
    }
}
export class ConflictException extends ApplicationException {
    constructor(message, options) {
        super(message, 409, options);
    }
}
export class UnauthorizedException extends ApplicationException {
    constructor(message, options) {
        super(message, 401, options);
    }
}
export class ForbiddenException extends ApplicationException {
    constructor(message, options) {
        super(message, 403, options);
    }
}
export const globalErrorHandler = (err, req, res, next) => {
    return res.status(err.statusCode || 500).json({
        message: err.message || "Something went wrong",
        stack: process.env.MODE === "DEV" ? err.stack : undefined,
        cause: err.cause,
    });
};
//# sourceMappingURL=error.response.js.map