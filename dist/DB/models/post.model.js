import mongoose, { Schema, Types } from "mongoose";
export var AllowCommentsEnum;
(function (AllowCommentsEnum) {
    AllowCommentsEnum["ALLOW"] = "ALLOW";
    AllowCommentsEnum["DENY"] = "DENY";
})(AllowCommentsEnum || (AllowCommentsEnum = {}));
export var AvailabilityEnum;
(function (AvailabilityEnum) {
    AvailabilityEnum["PUBLIC"] = "PUBLIC";
    AvailabilityEnum["FRIENDS"] = "FRIENDS";
    AvailabilityEnum["ONLY_ME"] = "ONLY_ME";
})(AvailabilityEnum || (AvailabilityEnum = {}));
export var likeUnlikeEnum;
(function (likeUnlikeEnum) {
    likeUnlikeEnum["LIKE"] = "LIKE";
    likeUnlikeEnum["UNLIKE"] = "UNLIKE";
})(likeUnlikeEnum || (likeUnlikeEnum = {}));
export const postSchema = new Schema({
    content: {
        type: String,
        required: function () {
            return !this.attachments?.length;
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
}, {
    timestamps: true,
});
export const PostModel = mongoose.models.Post || mongoose.model("Post", postSchema);
//# sourceMappingURL=post.model.js.map