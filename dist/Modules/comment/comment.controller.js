import { Router } from "express";
import { endpoint } from "../post/post.authorization.js";
import { cloudFileUpload, fileValidation } from "../../utils/multer/cloud.multer.js";
import { authentication } from "../../Middlewares/authentication.middleware.js";
import { validation } from "../../Middlewares/validation.middleware.js";
import { createCommentSchema } from "./comment.validation.js";
import commentService from "./comment.service.js";
import { TokenTypeEnum } from "../../utils/token/token.js";
const router = Router({
    mergeParams: true
});
router.post("/", authentication({ tokenType: TokenTypeEnum.ACCESS, accessRoles: endpoint.createComment }), cloudFileUpload({
    validation: fileValidation.images,
}).array("attachments", 3), validation(createCommentSchema), commentService.createComment);
export default router;
//# sourceMappingURL=comment.controller.js.map