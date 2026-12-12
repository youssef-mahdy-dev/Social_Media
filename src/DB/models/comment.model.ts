import mongoose, { Schema, Types } from "mongoose";

export interface IComment {
  content?: string;
  attachments?: string[];
  tags?: Types.ObjectId[];
  createdBy: Types.ObjectId;
  postId: Types.ObjectId;
}

const commentSchema = new Schema<IComment>(
  {
    content: {
      type: String,
      trim: true,
    },
    attachments: [
      {
        type: String,
      },
    ],
    tags: [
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
    postId: {
      type: Schema.Types.ObjectId,
      ref: "Post",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export const CommentModel = mongoose.model<IComment>(
  "Comment",
  commentSchema,
);