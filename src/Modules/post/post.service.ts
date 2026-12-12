import {
  AvailabilityEnum,
  likeUnlikeEnum,
  PostModel,
  type IPost,
} from "../../DB/models/post.model.js";
import { UserModel } from "../../DB/models/user.model.js";
import {
  BadRequestException,
  NotFoundException,
} from "../../utils/response/error.response.js";
import { type IPostDTO } from "./post.dto.js";
import { UserRepository } from "../../DB/repository/user.repository.js";
import { postRepository } from "../../DB/repository/post.repository.js";
import type { Request, Response } from "express";
import { v4 as uuid } from "uuid";
import { uploadFiles } from "../../utils/multer/s3.config.js";
import type { UpdateQuery } from "mongoose";
import userService from "../User/user.service.js";

 
class PostService {
  private _userModel = new UserRepository(UserModel);
  private _postModel = new postRepository(PostModel);

  createPost = async (req: Request, res: Response) => {
    const { tags = [] } = req.body;

    if (tags.length) {
      const users = await this._userModel.find({
        filter: { _id: { $in: tags } },
      });

      if (users.length !== tags.length) {
        throw new NotFoundException(
          "Some Mentioned User Does Not Exists",
        );
      }
    }

    let attachments: string[] = [];
    let assetPostFolderId: string | undefined;

    const files = (req.files ?? []) as Express.Multer.File[];

    if (files.length) {
      assetPostFolderId = uuid();

      attachments = await uploadFiles({
        files,
        path: `users/${req.user?._id}/post/${assetPostFolderId}`,
      });
    }

    const [post] = await PostModel.create([
      {
        ...req.body,
        attachments,
        assetPostFolderId,
        createdBy: req.user?._id,
      },
    ]);

    if (!post) {
      throw new BadRequestException("Fail To Create Post");
    }

    return res.status(201).json({
      message: "Post Created Successfully",
      post,
    });
  };

  likePost = async (req: Request, res: Response) => {
    const { postId } = req.params as unknown as {
      postId: string;
    };

    const { action } = req.query as unknown as {
      action: likeUnlikeEnum;
    };

    let update: UpdateQuery<IPost> = {
      $addToSet: {
        likes: req.user?._id,
      },
      $inc: {
        likeCount: 1,
      },
    };

    if (action === likeUnlikeEnum.UNLIKE) {
      update = {
        $pull: {
          likes: req.user?._id,
        },
        $inc: {
          likeCount: -1,
        },
      };
    }

    const post = await this._postModel.findOneAndUpdate({
      filter: {
        _id: postId,
        availability: AvailabilityEnum.PUBLIC,
      },
      update,
      options: {
        populate: [{ path: "createdBy", select: "username profileImage" }],
      },
    });

    if (!post) {
      throw new NotFoundException("Post Does Not Exists");
    }

    return res.status(200).json({
      message: "Done",
      post,
    });
  };

getAllPosts = async (req: Request, res: Response) => {
  const page = Number(req.query.page);
  const size = Number(req.query.size);

  const filter = {
    availability: AvailabilityEnum.PUBLIC,
  };

  const posts = await this._postModel.paginate({
    filter,
    page,
    size,
  });

  return res.status(200).json({
    message: "Posts Fetched Successfully",
    posts,
  });
};
}

export const postAvailability = (req: Request) => {
  return [
    { availability: AvailabilityEnum.PUBLIC },
    { availability: AvailabilityEnum.ONLY_ME, createdBy: req.user?._id },
    {
      availability: AvailabilityEnum.FRIENDS,
      createdBy: {
        $in: [...(req.user?.friends || []), req.user?._id],
      },
    },
    { availability: AvailabilityEnum.ONLY_ME, tags: { $in: req.user?._id } },
  ];
};

export default new PostService();