import mongoose, { Schema, Types, type HydratedDocument } from "mongoose";

export enum GenderEnum {
  MALE = "MALE",
  FEMALE = "FEMALE",
}

export enum RoleEnum {
  USER = "USER",
  ADMIN = "ADMIN",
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
}

const userSchema = new Schema<IUser>(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      enum: Object.values(GenderEnum),
      default: GenderEnum.MALE,
    },
    role: {
      type: String,
      enum: Object.values(RoleEnum),
      default: RoleEnum.USER,
    },
    confirmEmailOTP: String,
    confirmEmailOTPExpiresAt: {
      type: Date,
    },
    changeCredentialsTime: {
      type: Date,
    },
    confirmedAt: Date,
    profileImage: String,
    coverImages: [String],
  },
  {
    timestamps: true,
  },
);

userSchema
  .virtual("username")
  .set(function (value: string) {
    const parts = value.trim().split(/\s+/);
    this.set("firstName", parts[0] ?? "");
    this.set("lastName", parts.slice(1).join(" "));
  })
  .get(function () {
    return `${this.get("firstName") ?? ""} ${this.get("lastName") ?? ""}`.trim();
  });

export const UserModel =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export type HUserDocument = HydratedDocument<IUser>;
