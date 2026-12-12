import { AvailabilityEnum, likeUnlikeEnum, PostModel, } from "../../DB/models/post.model.js";
import { UserModel } from "../../DB/models/user.model.js";
import { BadRequestException, NotFoundException, } from "../../utils/response/error.response.js";
import {} from "./post.dto.js";
import { UserRepository } from "../../DB/repository/user.repository.js";
import { postRepository } from "../../DB/repository/post.repository.js";
import { v4 as uuid } from "uuid";
import { uploadFiles } from "../../utils/multer/s3.config.js";
import userService from "../User/user.service.js";
class PostService {
    _userModel = new UserRepository(UserModel);
    _postModel = new postRepository(PostModel);
    createPost = async (req, res) => {
        const { tags = [] } = req.body;
        if (tags.length) {
            const users = await this._userModel.find({
                filter: { _id: { $in: tags } },
            });
            if (users.length !== tags.length) {
                throw new NotFoundException("Some Mentioned User Does Not Exists");
            }
        }
        let attachments = [];
        let assetPostFolderId;
        const files = (req.files ?? []);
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
    likePost = async (req, res) => {
        const { postId } = req.params;
        const { action } = req.query;
        let update = {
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
    getAllPosts = async (req, res) => {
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
export const postAvailability = (req) => {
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
//# sourceMappingURL=post.service.js.map