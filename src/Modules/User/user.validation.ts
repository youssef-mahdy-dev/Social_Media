import z from "zod";
import { LogoutEnum } from "../../utils/token/token.js";
import { generalFields } from "../../Middlewares/validation.middleware.js";
import { fileValidation } from "../../utils/multer/cloud.multer.js";

export const logoutSchema = {
  body: z.strictObject({
    flag: z.enum(LogoutEnum).default(LogoutEnum.ONLY)
  }),
};
export const profileImageSchema = {
  body: z.strictObject({
    fieldname: generalFields.file.filename,
       originalname: generalFields.file.originalname,
       encoding: generalFields.file.encoding,
       mimetype: generalFields.file.mimetype,
       size: generalFields.file.size,
       destination: generalFields.file.destination,
       filename: generalFields.file.filename,
       finalPath: generalFields.file.finalPath,
       path: generalFields.file.path,
  }),
};
export const coverImagesSchema = {
  files: z.array(
    z.strictObject({
      fieldname: z.literal("coverImages"),
      originalname: generalFields.file.originalname,
      encoding: generalFields.file.encoding,
      mimetype: z.enum(fileValidation.images as [string, ...string[]]),
      size: z.number().max(5 * 1024 * 1024),
      destination: generalFields.file.destination,
      filename: generalFields.file.filename,
      path: generalFields.file.path,
      finalPath: generalFields.file.finalPath,
    })
  ).max(4),
};