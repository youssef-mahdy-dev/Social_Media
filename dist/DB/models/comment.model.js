import mongoose, { Schema, Types } from "mongoose";
const commentSchema = new Schema({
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
}, {
    timestamps: true,
});
export const CommentModel = mongoose.model("Comment", commentSchema);
//# sourceMappingURL=comment.model.js.map