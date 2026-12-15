import mongoose, { Types, type HydratedDocument } from "mongoose";
export declare enum GenderEnum {
    MALE = "MALE",
    FEMALE = "FEMALE"
}
export declare enum RoleEnum {
    USER = "USER",
    ADMIN = "ADMIN"
}
export interface IUser {
    _id: Types.ObjectId;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    gender: GenderEnum;
    role: RoleEnum;
    username?: string;
    confirmEmailOTP?: string;
    confirmedAt?: Date;
    confirmEmailOTPExpiresAt?: Date;
    changeCredentialsTime?: Date;
    profileImage?: string;
    coverImages?: string[];
    slug: string;
    wasNew?: boolean;
    friends?: Types.ObjectId[];
    confirmEmailOTPAttempts?: number;
    forgetPasswordOTP?: string;
    forgetPasswordOTPExpiresAt?: Date;
    forgetPasswordOTPAttempts?: number;
}
export declare const UserModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, mongoose.DefaultSchemaOptions> & IUser & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser & Required<{
    _id: Types.ObjectId;
}> & {
    __v: number;
}>;
export type HUserDocument = HydratedDocument<IUser>;
//# sourceMappingURL=user.model.d.ts.map