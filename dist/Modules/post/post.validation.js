import { z } from "zod";
import { generalFields } from "../../Middlewares/validation.middleware.js";
import { fileValidation } from "../../utils/multer/cloud.multer.js";
import { AllowCommentsEnum, AvailabilityEnum, likeUnlikeEnum, } from "../../DB/models/post.model.js";
export const createPostSchema = {
    body: z
        .object({
        content: z.string().optional(),
        attachments: z
            .array(generalFields.file(fileValidation.images))
            .max(3)
            .optional(),
        tags: z.array(generalFields.id).max(20).optional(),
        likes: z.array(generalFields.id).optional(),
        allowComments: z
            .enum(AllowCommentsEnum)
            .optional(),
        availability: z
            .enum(AvailabilityEnum)
            .optional(),
    })
        .superRefine((data, ctx) => {
        if (!data.content && !data.attachments?.length) {
            ctx.addIssue({
                code: "custom",
                path: ["content"],
                message: "Please Provide content or attachments",
            });
        }
        if (data.tags &&
            [...new Set(data.tags)].length !== data.tags.length) {
            ctx.addIssue({
                code: "custom",
                path: ["tags"],
                message: "Please Provide Unique Tags",
            });
        }
    }),
};
export const likePostSchema = {
    params: z.strictObject({
        postId: generalFields.id,
    }),
    query: z.strictObject({
        action: z.enum(likeUnlikeEnum).default(likeUnlikeEnum.LIKE),
    }),
};
//# sourceMappingURL=post.validation.js.map