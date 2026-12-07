import { type JwtPayload, type Secret, type SignOptions } from "jsonwebtoken";
export declare enum SignatureLevelEnum {
    USER = "USER",
    ADMIN = "ADMIN"
}
export declare enum TokenTypeEnum {
    ACCESS = "ACCESS",
    REFRESH = "REFRESH"
}
export declare enum LogoutEnum {
    ONLY = "ONLY",
    ALL = "ALL"
}
import { RoleEnum, type HUserDocument } from "../../DB/models/user.model.js";
export declare const generateToken: ({ payload, secret, options, }: {
    payload: object;
    secret: Secret;
    options: SignOptions;
}) => Promise<string>;
export declare const verifyToken: ({ token, secret, }: {
    token: string;
    secret: Secret;
}) => Promise<JwtPayload>;
export declare const getSignatureLevel: (role?: RoleEnum) => SignatureLevelEnum;
export declare const getSignature: (signatureLevel?: SignatureLevelEnum) => {
    access_token: string;
    refresh_token: string;
};
export declare const createLoginCredentials: (user: HUserDocument) => Promise<{
    access_token: string;
    refresh_token: string;
}>;
export declare const decodedToken: ({ authorization, tokenType, }: {
    authorization: string;
    tokenType?: TokenTypeEnum;
}) => Promise<{
    user: import("mongoose").Document<unknown, {}, import("../../DB/models/user.model.js").IUser, {}, import("mongoose").DefaultSchemaOptions> & import("../../DB/models/user.model.js").IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    };
    decoded: JwtPayload;
}>;
export declare const createRevokeToken: (decoded: JwtPayload) => Promise<import("mongoose").Document<unknown, {}, import("../../DB/models/token.model.js").IToken, {}, import("mongoose").DefaultSchemaOptions> & import("../../DB/models/token.model.js").IToken & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}>;
//# sourceMappingURL=token.d.ts.map