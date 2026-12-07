import { Router } from "express";

import userService from "./user.service.js";

import {
  authentication,
} from "../../Middlewares/authentication.middleware.js";

import {
  TokenTypeEnum,
} from "../../utils/token/token.js";

import {
  RoleEnum,
} from "../../DB/models/user.model.js";

import {
  validation,
} from "../../Middlewares/validation.middleware.js";

import {
  logoutSchema,
} from "./user.validation.js";
import { cloudFileUpload, fileValidation, StorageEnum } from "../../utils/multer/cloud.multer.js";

const router: Router = Router();

router.get(
  "/profile",
  authentication({
    tokenType: TokenTypeEnum.ACCESS,
    accessRoles: [RoleEnum.USER],
  }),
  userService.getProfile
);

router.post(
  "/logout",
  authentication({
    tokenType: TokenTypeEnum.ACCESS,
    accessRoles: [RoleEnum.USER],
  }),
  validation(logoutSchema),
  userService.logout
);
router.patch(
  "/profile-image",
  authentication({
    tokenType: TokenTypeEnum.ACCESS,
    accessRoles: [RoleEnum.USER],
  }),
  cloudFileUpload({
    validation: fileValidation.images,
    storageApproach: StorageEnum.MEMORY,
    maxSizeMB: 6,
  }).single("attachments"),
  userService.profileImage
);

router.patch(
  "/cover-images",
  authentication({
    tokenType: TokenTypeEnum.ACCESS,
    accessRoles: [RoleEnum.USER],
  }),
  cloudFileUpload({
    validation: fileValidation.images,
    storageApproach: StorageEnum.MEMORY,
    maxSizeMB: 6,
  }).array("attachments", 5),
  userService.coverImages
);


export default router;