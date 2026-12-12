
import mongoose, { Schema, Types, type HydratedDocument } from "mongoose";

export enum AllowCommentsEnum {
  ALLOW = "ALLOW",
  DENY = "DENY",
}

export enum AvailabilityEnum {
  PUBLIC = "PUBLIC",
  FRIENDS = "FRIENDS",
  ONLY_ME = "ONLY_ME",
}

export enum likeUnlikeEnum {
  LIKE = "LIKE",
  UNLIKE = "UNLIKE",
}

export interface IPost {
  content?: string;
  attachments?: string[];
  assetPostFolderId?: string;
  allowComments: AllowCommentsEnum;
  availability: AvailabilityEnum;
  tags: Types.ObjectId[];
  likes: Types.ObjectId[];
  createdBy: Types.ObjectId;
  freezedBy?: Types.ObjectId;
  freezedAt?: Date;
  restoredBy?: Types.ObjectId;
  restoredAt?: Date;
}



export const postSchema = new Schema<IPost>(
  {
    content: {
      type: String,
      required:function (this:IPost) {
        return !this.attachments?.length
      }
    },

    attachments: {
      type: [String],
      default: [],
    },

    assetPostFolderId: {
      type: String,
    },

    allowComments: {
      type: String,
      enum: AllowCommentsEnum,
      default: AllowCommentsEnum.ALLOW,
    },

    availability: {
      type: String,
      enum: AvailabilityEnum,
      default: AvailabilityEnum.PUBLIC,
    },

    tags: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    likes: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    freezedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    freezedAt: Date,

    restoredBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    restoredAt: Date,
  },
  {
    timestamps: true,
  }
);

export const PostModel =
  mongoose.models.Post || mongoose.model<IPost>("Post", postSchema);

  export type HPostDocument = HydratedDocument<IPost>
