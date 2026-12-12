import type { NextFunction, Request, Response } from "express";

import { BadRequestException } from "../utils/response/error.response.js";

import { ZodError, ZodType } from "zod";

import * as z from "zod";
import { Types } from "mongoose";

type KeyReqType = keyof Request;

type SchemaType = Partial<Record<KeyReqType, ZodType>>;

export const validation = (schema: SchemaType) => {
  return (req: Request, res: Response, next: NextFunction): NextFunction => {
    const validationErrors: Array<{
      key: KeyReqType;
      issues: Array<{
        message: string;
        path: (string | number | symbol)[];
      }>;
    }> = [];

    for (const key of Object.keys(schema) as KeyReqType[]) {
      if (!schema[key]) continue;

      const validationResults = schema[key].safeParse(req[key]);

      if (!validationResults.success) {
        const errors = validationResults.error as ZodError;

        validationErrors.push({
          key,

          issues: errors.issues.map((issue) => {
            return {
              message: issue.message,
              path: issue.path,
            };
          }),
        });
      }
    }

    if (validationErrors.length > 0) {
      throw new BadRequestException("Validation Error", {
        cause: validationErrors,
      });
    }

    return next() as unknown as NextFunction;
  };
};
export const generalFields = {
  username: z
    .string({ error: "username is required" })
    .min(3, {
      error: "username must be at least 3 characters long",
    })
    .max(30, {
      error: "username must be at most 30 characters long",
    }),

  email: z.email({
    error: "invalid email address",
  }),

  password: z.string(),

  confirmPassword: z.string(),

  otp: z.string().regex(/^\d{6}$/),

  id: z
    .string()
    .refine((value) => Types.ObjectId.isValid(value), {
      message: "Invalid ObjectId Format",
    }),

  file: (mimetypes: string[], fieldname?: string) =>
    z.object({
      fieldname: fieldname ? z.literal(fieldname) : z.string(),
      originalname: z.string(),
      encoding: z.string(),
      mimetype: z.string().refine((val) => mimetypes.includes(val), {
        message: "Invalid file type",
      }),
      size: z.number().positive(),
      destination: z.string().optional(),
      filename: z.string().optional(),
      finalPath: z.string().optional(),
      path: z.string().optional(),
    }),
};