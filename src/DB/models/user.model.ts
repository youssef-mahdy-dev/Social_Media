import mongoose, { Schema, Types, type HydratedDocument } from "mongoose";
import { BadRequestException } from "../../utils/response/error.response.js";
import { generateHash } from "../../utils/security/hash.js";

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
  slug: string;
  wasNew?: boolean;
  friends?: Types.ObjectId[];

  confirmEmailOTPAttempts?: number;

  forgetPasswordOTP?: string;
  forgetPasswordOTPExpiresAt?: Date;

  forgetPasswordOTPAttempts?: number;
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
    slug: {
      type: String,
      required: true,
      minlength: 2,
      maxlength: 51,
    },

    forgetPasswordOTP: String,
    forgetPasswordOTPExpiresAt: Date,

    confirmEmailOTPAttempts: { type: Number, default: 0 },

    forgetPasswordOTPAttempts: {
      type: Number,
      default: 0,
    },

    friends: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  {
    timestamps: true,
  },
);

userSchema
  .virtual("username")
  .set(function (value: string) {
    const [firstName, lastName] = value.split(" ");

    this.set({
      firstName,
      lastName,
      slug: value.replaceAll(/\s+/g, "-"),
    });
  })
  .get(function () {
    return `${this.firstName} ${this.lastName}`;
  });

userSchema.pre("validate", async function () {
  console.log("Pre Validate Hook");

  if (!this.slug?.includes("-")) {
    throw new BadRequestException(
      "Slug is required and must hold - like ex: first-name-last-name",
    );
  }
});

userSchema.pre(
  "updateOne",
  { document: true, query: false },
  async function () {
    console.log("Document UpdateOne Hook");
    console.log(this);
  },
);

export const UserModel =
  mongoose.models.User || mongoose.model<IUser>("User", userSchema);

export type HUserDocument = HydratedDocument<IUser>;
