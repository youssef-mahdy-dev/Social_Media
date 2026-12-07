// import { sign, type Secret, type SignOptions } from "jsonwebtoken";
import jwt, {} from "jsonwebtoken";
import { BadRequestException, NotFoundException, UnauthorizedException } from "../response/error.response.js";
import { v4 as uuid } from "uuid";
export var SignatureLevelEnum;
(function (SignatureLevelEnum) {
    SignatureLevelEnum["USER"] = "USER";
    SignatureLevelEnum["ADMIN"] = "ADMIN";
})(SignatureLevelEnum || (SignatureLevelEnum = {}));
export var TokenTypeEnum;
(function (TokenTypeEnum) {
    TokenTypeEnum["ACCESS"] = "ACCESS";
    TokenTypeEnum["REFRESH"] = "REFRESH";
})(TokenTypeEnum || (TokenTypeEnum = {}));
export var LogoutEnum;
(function (LogoutEnum) {
    LogoutEnum["ONLY"] = "ONLY";
    LogoutEnum["ALL"] = "ALL";
})(LogoutEnum || (LogoutEnum = {}));
import { RoleEnum, UserModel } from "../../DB/models/user.model.js";
import { TokenRepository } from "../../DB/repository/token.repository.js";
import { UserRepository } from "../../DB/repository/user.repository.js";
import { TokenModel } from "../../DB/models/token.model.js";
export const generateToken = async ({ payload, secret, options, }) => {
    return await jwt.sign(payload, secret, options);
};
export const verifyToken = async ({ token, secret, }) => {
    return (await jwt.verify(token, secret));
};
export const getSignatureLevel = (role = RoleEnum.USER) => {
    switch (role) {
        case RoleEnum.ADMIN:
            return SignatureLevelEnum.ADMIN;
        case RoleEnum.USER:
        default:
            return SignatureLevelEnum.USER;
    }
};
export const getSignature = (signatureLevel = SignatureLevelEnum.USER) => {
    let signatures = {
        access_token: "",
        refresh_token: "",
    };
    switch (signatureLevel) {
        case SignatureLevelEnum.ADMIN:
            signatures.access_token =
                process.env.ACCESS_ADMIN_TOKEN_SECRET || "";
            signatures.refresh_token =
                process.env.REFRESH_ADMIN_TOKEN_SECRET || "";
            break;
        case SignatureLevelEnum.USER:
            signatures.access_token =
                process.env.ACCESS_USER_TOKEN_SECRET || "";
            signatures.refresh_token =
                process.env.REFRESH_USER_TOKEN_SECRET || "";
            break;
    }
    if (!signatures.access_token || !signatures.refresh_token) {
        throw new Error("Token secrets are missing from environment variables");
    }
    return signatures;
};
export const createLoginCredentials = async (user) => {
    const signatureLevel = getSignatureLevel(user.role);
    const signatures = getSignature(signatureLevel);
    const jwtid = uuid();
    const access_token = await generateToken({
        payload: {
            _id: user._id.toString(),
        },
        secret: signatures.access_token,
        options: {
            expiresIn: Number(process.env.ACCESS_EXPIRES_IN),
            jwtid,
        },
    });
    const refresh_token = await generateToken({
        payload: {
            _id: user._id.toString(),
        },
        secret: signatures.refresh_token,
        options: {
            expiresIn: Number(process.env.REFRESH_EXPIRES_IN),
            jwtid,
        },
    });
    return {
        access_token,
        refresh_token,
    };
};
export const decodedToken = async ({ authorization, tokenType = TokenTypeEnum.ACCESS, }) => {
    const userRepo = new UserRepository(UserModel);
    const tokenRepo = new TokenRepository(TokenModel);
    const [bearer, token] = authorization.split(" ");
    if (!bearer || !token || authorization.split(" ").length !== 2) {
        throw new UnauthorizedException("Missing or Invalid Token Parts");
    }
    if (bearer !== SignatureLevelEnum.USER &&
        bearer !== SignatureLevelEnum.ADMIN) {
        throw new UnauthorizedException("Invalid Token Signature Level");
    }
    const signatures = getSignature(bearer);
    const decoded = await verifyToken({
        token,
        secret: tokenType === TokenTypeEnum.REFRESH
            ? signatures.refresh_token
            : signatures.access_token,
    });
    if (!decoded._id ||
        !decoded.iat ||
        !decoded.jti) {
        throw new UnauthorizedException("Invalid Token Payload");
    }
    // Check revoked token
    const revokedToken = await tokenRepo.findOne({
        filter: {
            jti: decoded.jti,
        },
    });
    if (revokedToken) {
        throw new UnauthorizedException("Invalid or old login credentials");
    }
    // Check user existence
    const user = await userRepo.findOne({
        filter: {
            _id: decoded._id,
        },
    });
    if (!user) {
        throw new NotFoundException("User Not Found");
    }
    // Check logout from all devices
    if (user.changeCredentialsTime &&
        user.changeCredentialsTime.getTime() >= decoded.iat * 1000) {
        throw new UnauthorizedException("Logged out from All Devices");
    }
    return {
        user,
        decoded,
    };
};
export const createRevokeToken = async (decoded) => {
    const tokenRepo = new TokenRepository(TokenModel);
    const [result] = (await tokenRepo.create({
        data: [
            {
                jti: decoded.jti,
                expiresIn: decoded.exp,
                userId: decoded._id,
            },
        ],
    })) || [];
    if (!result) {
        throw new BadRequestException("Fail to revoke token");
    }
    return result;
};
//# sourceMappingURL=token.js.map