import z from "zod";
import { LogoutEnum } from "../../utils/token/token.js";
import { generalFields } from "../../Middlewares/validation.middleware.js";
import { fileValidation } from "../../utils/multer/cloud.multer.js";
export const logoutSchema = {
    body: z.strictObject({
        flag: z.enum(LogoutEnum).default(LogoutEnum.ONLY),
    }),
};
export const profileImageSchema = {
    body: z.strictObject({
        attachment: generalFields.file(fileValidation.images, "profileImage"),
    }),
};
export const coverImagesSchema = {
    files: z
        .array(generalFields.file(fileValidation.images, "coverImages").refine((file) => file.size <= 5 * 1024 * 1024, { message: "Each cover image must be at most 5MB" }))
        .max(4),
};
//# sourceMappingURL=user.validation.js.map