import * as z from "zod";
export declare const createCommentSchema: {
    params: z.ZodObject<{
        postId: z.ZodString;
    }, z.core.$strict>;
    body: z.ZodObject<{
        content: z.ZodOptional<z.ZodString>;
        attachments: z.ZodOptional<z.ZodArray<z.ZodString>>;
        tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>;
};
//# sourceMappingURL=comment.validation.d.ts.map