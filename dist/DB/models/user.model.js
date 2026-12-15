import mongoose, { Schema, Types } from "mongoose";
import { BadRequestException } from "../../utils/response/error.response.js";
import { generateHash } from "../../utils/security/hash.js";
export var GenderEnum;
(function (GenderEnum) {
    GenderEnum["MALE"] = "MALE";
    GenderEnum["FEMALE"] = "FEMALE";
})(GenderEnum || (GenderEnum = {}));
export var RoleEnum;
(function (RoleEnum) {
    RoleEnum["USER"] = "USER";
    RoleEnum["ADMIN"] = "ADMIN";
})(RoleEnum || (RoleEnum = {}));
const userSchema = new Schema({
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
}, {
    timestamps: true,
});
userSchema
    .virtual("username")
    .set(function (value) {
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
        throw new BadRequestException("Slug is required and must hold - like ex: first-name-last-name");
    }
});
userSchema.pre("updateOne", { document: true, query: false }, async function () {
    console.log("Document UpdateOne Hook");
    console.log(this);
});
export const UserModel = mongoose.models.User || mongoose.model("User", userSchema);
//# sourceMappingURL=user.model.js.map