import * as z from "zod";
import { generalFields } from "../../Middlewares/validation.middleware.js";
export const loginSchema = {
    body: z.strictObject({
        email: generalFields.email,
        password: generalFields.password,
    }),
};
export const signUpSchema = {
    body: loginSchema.body
        .extend({
        username: generalFields.username,
        confirmPassword: generalFields.confirmPassword,
    })
        .superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                path: ["confirmPassword"],
                message: "Password Mismatch",
            });
        }
        if (data.username?.split(" ").length !== 2) {
            ctx.addIssue({
                code: "custom",
                path: ["username"],
                message: "username must be 2 words",
            });
        }
    }),
};
export const confirmEmailSchema = {
    body: z.strictObject({
        email: generalFields.email,
        otp: generalFields.otp,
    }),
};
export const forgetPasswordSchema = {
    body: z.strictObject({
        email: generalFields.email,
    }),
};
export const resendConfirmationOtpSchema = {
    body: forgetPasswordSchema.body.extend({})
};
export const resetPasswordSchema = {
    body: z
        .strictObject({
        email: generalFields.email,
        otp: generalFields.otp,
        password: generalFields.password,
        confirmPassword: generalFields.confirmPassword,
    })
        .superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                path: ["confirmPassword"],
                message: "Password Mismatch",
            });
        }
    }),
};
//# sourceMappingURL=auth.validation.js.map