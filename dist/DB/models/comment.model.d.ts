import mongoose, { Types } from "mongoose";
export interface IComment {
    content?: string;
    attachments?: string[];
    tags?: Types.ObjectId[];
    createdBy: Types.ObjectId;
    postId: Types.ObjectId;
}
export declare const CommentModel: mongoose.Model<IComment, {}, {}, {}, mongoose.Document<unknown, {}, IComment, {}, mongoose.DefaultSchemaOptions> & IComment & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IComment & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=comment.model.d.ts.map