import {} from "mongoose";
import {} from "jsonwebtoken";
import { UserModel } from "../../DB/models/user.model.js";
import { UserRepository } from "../../DB/repository/user.repository.js";
import { createRevokeToken, LogoutEnum } from "../../utils/token/token.js";
import {} from "./user.dto.js";
import { createPresignedURL, uploadFile, uploadFiles, } from "../../utils/multer/s3.config.js";
import { UnauthorizedException } from "../../utils/response/error.response.js";
class UserService {
    _userModel = new UserRepository(UserModel);
    getProfile = async (req, res) => {
        return res.status(200).json({
            message: "Done",
            data: {
                user: req.user,
                decoded: req.decoded,
            },
        });
    };
    logout = async (req, res) => {
        const { flag } = req.body;
        let statusCode = 200;
        const update = {};
        switch (flag) {
            case LogoutEnum.ONLY:
                await createRevokeToken(req.decoded);
                statusCode = 201;
                break;
            case LogoutEnum.ALL:
                update.changeCredentialsTime = new Date();
                break;
        }
        if (flag === LogoutEnum.ALL) {
            if (!req.user?._id)
                throw new UnauthorizedException("User not authenticated");
            await this._userModel.updateOne({
                filter: {
                    _id: req.user._id,
                },
                update,
            });
        }
        return res.status(statusCode).json({
            message: "Logged out successfully",
        });
    };
    profileImage = async (req, res) => {
        const { ContentType, originalname, } = req.body;
        const userId = req.decoded?._id;
        if (!userId)
            throw new UnauthorizedException("user not authorized");
        const { url, Key } = await createPresignedURL({
            ContentType,
            originalname,
            Path: `users/${userId}`
        });
        await this._userModel.updateOne({
            filter: { _id: userId },
            update: { profileImage: Key },
        });
        return res.status(200).json({ message: "profile image uploded successfully", url, Key });
    };
    coverImages = async (req, res) => {
        const keys = await uploadFiles({
            files: req.files,
            path: `users/${req.decoded?._id}/cover`,
        });
        await this._userModel.updateOne({
            filter: { _id: req.decoded?._id },
            update: { coverImages: keys },
        });
        return res.status(200).json({ message: "Done", keys });
    };
}
export default new UserService();
//# sourceMappingURL=user.service.js.map