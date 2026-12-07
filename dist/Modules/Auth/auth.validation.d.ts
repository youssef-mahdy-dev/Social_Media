import * as z from "zod";
export declare const loginSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        password: z.ZodString;
    }, z.core.$strict>;
};
export declare const signUpSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        password: z.ZodString;
        username: z.ZodString;
        confirmPassword: z.ZodString;
    }, z.core.$strict>;
};
export declare const confirmEmailSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        otp: z.ZodString;
    }, z.core.$strict>;
};
//# sourceMappingURL=auth.validation.d.ts.map