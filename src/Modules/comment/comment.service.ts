import type { Request, Response } from "express";
import { UserModel } from "../../DB/models/user.model.js";

import { generateOtp } from "../../utils/generateOtp.js";
import { compareHash, generateHash } from "../../utils/security/hash.js";
import { emailEvent } from "../../utils/events/email.events.js";
import { createLoginCredentials } from "../../utils/token/token.js";
import { CommentRepository } from "../../DB/repository/comment.repository.js";
import { postRepository } from "../../DB/repository/post.repository.js";
import { AllowCommentsEnum, PostModel } from "../../DB/models/post.model.js";
import { postAvailability } from "../post/post.service.js";
import {
  BadRequestException,
  NotFoundException,
} from "../../utils/response/error.response.js";
import { UserRepository } from "../../DB/repository/user.repository.js";
import { CommentModel } from "../../DB/models/comment.model.js";
import { deleteFiles, uploadFiles } from "../../utils/multer/s3.config.js";

class CommentService {
  private _userModel = new UserRepository(UserModel);
  private _postModel = new postRepository(PostModel);
  private _commentModel = new CommentRepository(CommentModel);

  constructor() {}

  createComment = async (req: Request, res: Response) => {
    const { postId } = req.params as unknown as { postId: string };
    const post = await this._postModel.findOne({
      filter: {
        _id: postId,
        allowComments: AllowCommentsEnum.ALLOW,
        $or:[ postAvailability(req)],
      },
    });

    if (!post) throw new NotFoundException("Fail To Match Results");

    if (
      req.body.tags?.length &&
      (await this._userModel.find({ filter: { _id: { $in: req.body.tags } } }))
        .length !== req.body.tags.length
    ) {
      throw new NotFoundException("Some Mentioned User does not exists");
    }

    let attachments: string[] = [];
    if (req.files?.length) {
      attachments = await uploadFiles({
        files: req.files as Express.Multer.File[],
        path: `users/${post.createdBy}/post/${post.assetPostFolderId}`,
      });
    }

    const [comment] =
      (await this._commentModel.create({
        data: [
          {
            ...req.body,
            attachments,
            postId,
            createdBy: req.user?._id,
          },
        ],
      })) || [];

    if (!comment) {
      if (attachments.length) {
        await deleteFiles({ urls: attachments });
      }
      throw new BadRequestException("Fail to create Comment");
    }

    return res.status(201).json({ message: "Comment Created Successfully" });
  };
}

export default new CommentService();
