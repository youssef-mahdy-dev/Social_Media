import mongoose, { Schema, Types } from "mongoose";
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
}, {
    timestamps: true,
});
userSchema
    .virtual("username")
    .set(function (value) {
    const parts = value.trim().split(/\s+/);
    this.set("firstName", parts[0] ?? "");
    this.set("lastName", parts.slice(1).join(" "));
})
    .get(function () {
    return `${this.get("firstName") ?? ""} ${this.get("lastName") ?? ""}`.trim();
});
export const UserModel = mongoose.models.User || mongoose.model("User", userSchema);
//# sourceMappingURL=user.model.js.map