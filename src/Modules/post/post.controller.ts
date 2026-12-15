
import { Router } from "express";

import { createPostSchema, likePostSchema } from "./post.validation.js";
import postService from "./post.service.js";
import { authentication } from "../../Middlewares/authentication.middleware.js";
import { TokenTypeEnum } from "../../utils/token/token.js";
import { validation } from "../../Middlewares/validation.middleware.js";
import { type IPostDTO } from "./post.dto.js";
import { RoleEnum } from "../../DB/models/user.model.js";
import commentRouter from "../comment/comment.controller.js";

const router: Router = Router();


router.post(
  "/",
  authentication({tokenType:TokenTypeEnum.ACCESS, accessRoles:[RoleEnum.USER]}),
  validation(createPostSchema),
  postService.createPost
);


router.patch(
  "/:postId/like",
  authentication({tokenType:TokenTypeEnum.ACCESS, accessRoles:[RoleEnum.USER]}),
  validation(likePostSchema),
  postService.likePost
);




router.get(
  "/",
  authentication({tokenType:TokenTypeEnum.ACCESS, accessRoles:[RoleEnum.USER]}),
  postService.getAllPosts
);

router.use("/:postId/comment", commentRouter);
export default router;
