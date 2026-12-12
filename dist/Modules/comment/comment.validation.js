import * as z from "zod";
import { generalFields } from "../../Middlewares/validation.middleware.js";
export const createCommentSchema = {
    params: z.strictObject({
        postId: generalFields.id,
    }),
    body: z
        .object({
        content: z.string().trim().optional(),
        attachments: z.array(z.string()).max(3).optional(),
        tags: z.array(generalFields.id).optional(),
    })
        .superRefine((data, ctx) => {
        if (!data.content && !data.attachments?.length) {
            ctx.addIssue({
                code: "custom",
                message: "Content Or Attachments Is Required",
            });
        }
        if (data.tags && new Set(data.tags).size !== data.tags.length) {
            ctx.addIssue({
                code: "custom",
                message: "Duplicate Tags Are Not Allowed",
            });
        }
    }),
};
//# sourceMappingURL=comment.validation.js.map