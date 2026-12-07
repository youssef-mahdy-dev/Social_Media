import {} from "express";
import { decodedToken, TokenTypeEnum } from "../utils/token/token.js";
import { BadRequestException, UnauthorizedException } from "../utils/response/error.response.js";
import { RoleEnum } from "../DB/models/user.model.js";
import { ForbiddenException, } from "../utils/response/error.response.js";
export const authentication = ({ tokenType = TokenTypeEnum.ACCESS, accessRoles = [], }) => {
    return async (req, res, next) => {
        if (!req.headers.authorization) {
            throw new BadRequestException("Missing Authorization Header");
        }
        const { user, decoded } = await decodedToken({
            authorization: req.headers.authorization,
            tokenType,
        });
        if (!accessRoles.includes(user.role)) {
            throw new ForbiddenException("You are not authorized to access this route");
        }
        req.user = user;
        req.decoded = decoded;
        return next();
    };
};
//# sourceMappingURL=authentication.middleware.js.map