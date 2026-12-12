import { z } from "zod";
import { AllowCommentsEnum, AvailabilityEnum, likeUnlikeEnum } from "../../DB/models/post.model.js";
export declare const createPostSchema: {
    body: z.ZodObject<{
        content: z.ZodOptional<z.ZodString>;
        attachments: z.ZodOptional<z.ZodArray<z.ZodObject<{
            fieldname: z.ZodLiteral<string> | z.ZodString;
            originalname: z.ZodString;
            encoding: z.ZodString;
            mimetype: z.ZodString;
            size: z.ZodNumber;
            destination: z.ZodOptional<z.ZodString>;
            filename: z.ZodOptional<z.ZodString>;
            finalPath: z.ZodOptional<z.ZodString>;
            path: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
        likes: z.ZodOptional<z.ZodArray<z.ZodString>>;
        allowComments: z.ZodOptional<z.ZodEnum<typeof AllowCommentsEnum>>;
        availability: z.ZodOptional<z.ZodEnum<typeof AvailabilityEnum>>;
    }, z.core.$strip>;
};
export declare const likePostSchema: {
    params: z.ZodObject<{
        postId: z.ZodString;
    }, z.core.$strict>;
    query: z.ZodObject<{
        action: z.ZodDefault<z.ZodEnum<typeof likeUnlikeEnum>>;
    }, z.core.$strict>;
};
//# sourceMappingURL=post.validation.d.ts.map