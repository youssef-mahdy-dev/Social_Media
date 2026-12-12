import z from "zod";
import { LogoutEnum } from "../../utils/token/token.js";
export declare const logoutSchema: {
    body: z.ZodObject<{
        flag: z.ZodDefault<z.ZodEnum<typeof LogoutEnum>>;
    }, z.core.$strict>;
};
export declare const profileImageSchema: {
    body: z.ZodObject<{
        attachment: z.ZodObject<{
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
    }, z.core.$strict>;
};
export declare const coverImagesSchema: {
    files: z.ZodArray<z.ZodObject<{
        fieldname: z.ZodLiteral<string> | z.ZodString;
        originalname: z.ZodString;
        encoding: z.ZodString;
        mimetype: z.ZodString;
        size: z.ZodNumber;
        destination: z.ZodOptional<z.ZodString>;
        filename: z.ZodOptional<z.ZodString>;
        finalPath: z.ZodOptional<z.ZodString>;
        path: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
};
//# sourceMappingURL=user.validation.d.ts.map