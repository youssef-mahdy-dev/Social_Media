// import {
//   model,
//   models,
//   Schema,
//   Types,
//   type HydratedDocument,
// } from "mongoose";
import mongoose, { Model, model, Schema, SchemaTypeOptions } from "mongoose";
export const tokenSchema = new Schema({
    jti: {
        type: String,
        required: true,
        unique: true
    },
    expiresIn: {
        type: Number,
        required: true
    },
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User"
    }
}, {
    timestamps: true
});
export const TokenModel = mongoose.models.Token || model("Token", tokenSchema);
//# sourceMappingURL=token.model.js.map