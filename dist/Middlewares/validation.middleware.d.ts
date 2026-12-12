import type { NextFunction, Request, Response } from "express";
import { ZodType } from "zod";
import * as z from "zod";
type KeyReqType = keyof Request;
type SchemaType = Partial<Record<KeyReqType, ZodType>>;
export declare const validation: (schema: SchemaType) => (req: Request, res: Response, next: NextFunction) => NextFunction;
export declare const generalFields: {
    username: z.ZodString;
    email: z.ZodEmail;
    password: z.ZodString;
    confirmPassword: z.ZodString;
    otp: z.ZodString;
    id: z.ZodString;
    file: (mimetypes: string[], fieldname?: string) => z.ZodObject<{
        fieldname: z.ZodLiteral<string> | z.ZodString;
        originalname: z.ZodString;
        encoding: z.ZodString;
        mimetype: z.ZodString;
        size: z.ZodNumber;
        destination: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        finalPath: z.ZodOptional<z.ZodString>;
        path: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
export {};
//# sourceMappingURL=validation.middleware.d.ts.map