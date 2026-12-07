import { type UpdateQuery } from "mongoose";
import { type JwtPayload } from "jsonwebtoken";

import { type IUser, UserModel } from "../../DB/models/user.model.js";

import { UserRepository } from "../../DB/repository/user.repository.js";

import { createRevokeToken, LogoutEnum } from "../../utils/token/token.js";

import { type ILogoutDTO } from "./user.dto.js";
import type { Request, Response } from "express";
import {
  createPresignedURL,
  uploadFile,
  uploadFiles,
} from "../../utils/multer/s3.config.js";
import { UnauthorizedException } from "../../utils/response/error.response.js";

class UserService {
  private _userModel = new UserRepository(UserModel);

  getProfile = async (req: Request, res: Response): Promise<Response> => {
    return res.status(200).json({
      message: "Done",
      data: {
        user: req.user,
        decoded: req.decoded,
      },
    });
  };

  logout = async (req: Request, res: Response): Promise<Response> => {
    const { flag }: ILogoutDTO = req.body;

    let statusCode = 200;

    const update: UpdateQuery<IUser> = {};

    switch (flag) {
      case LogoutEnum.ONLY:
        await createRevokeToken(req.decoded as JwtPayload);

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

  // profileImage = async (
  //   req: Request,
  //   res: Response,
  // ): Promise<Response> => {
  //   const {
  //     ContentType,
  //     originalname,
  //   }: {
  //     ContentType: string;
  //     originalname: string;
  //   } = req.body;

  //   const userId = req.decoded?._id;

  //   if (!userId) {
  //     throw new UnauthorizedException("User not authenticated");
  //   }

  //   const { url, Key } = await createPresignedURL({
  //     ContentType,
  //     originalname,
  //     Path: `users/${userId}`,
  //   });

  //   await this._userModel.updateOne({
  //     filter: { _id: userId },
  //     update: {
  //       profileImage: Key,
  //     },
  //   });

  //   return res.status(200).json({
  //     message: "Done",
  //     url,
  //     Key,
  //   });
  // };

  profileImage = async ( req: Request, res: Response ): Promise<Response> => {
    const {
      ContentType,
      originalname,
    }: { ContentType: string; originalname: string } = req.body;

    const userId = req.decoded?._id;

    if (!userId) throw new UnauthorizedException("user not authorized");

    const { url, Key } = await createPresignedURL({
      ContentType,
      originalname,
      Path:`users/${userId}`
    });

  await this._userModel.updateOne({
      filter: { _id: userId },
      update: {profileImage:Key},
    });

    return res.status(200).json({message:"profile image uploded successfully",url,Key})

  };

  coverImages = async (req: Request, res: Response): Promise<Response> => {
    const keys = await uploadFiles({
      files: req.files as Express.Multer.File[],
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
