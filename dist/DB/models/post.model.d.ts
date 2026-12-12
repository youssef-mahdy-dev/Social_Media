import mongoose, { Schema, Types, type HydratedDocument } from "mongoose";
export declare enum AllowCommentsEnum {
    ALLOW = "ALLOW",
    DENY = "DENY"
}
export declare enum AvailabilityEnum {
    PUBLIC = "PUBLIC",
    FRIENDS = "FRIENDS",
    ONLY_ME = "ONLY_ME"
}
export declare enum likeUnlikeEnum {
    LIKE = "LIKE",
    UNLIKE = "UNLIKE"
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
export declare const postSchema: Schema<IPost, mongoose.Model<IPost, any, any, any, any, any, IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, IPost, mongoose.Document<unknown, {}, IPost, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    content?: mongoose.SchemaDefinitionProperty<string | undefined, IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    attachments?: mongoose.SchemaDefinitionProperty<string[] | undefined, IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    assetPostFolderId?: mongoose.SchemaDefinitionProperty<string | undefined, IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    allowComments?: mongoose.SchemaDefinitionProperty<AllowCommentsEnum, IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    availability?: mongoose.SchemaDefinitionProperty<AvailabilityEnum, IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    tags?: mongoose.SchemaDefinitionProperty<Types.ObjectId[], IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    likes?: mongoose.SchemaDefinitionProperty<Types.ObjectId[], IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    createdBy?: mongoose.SchemaDefinitionProperty<Types.ObjectId, IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    freezedBy?: mongoose.SchemaDefinitionProperty<Types.ObjectId | undefined, IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    freezedAt?: mongoose.SchemaDefinitionProperty<Date | undefined, IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    restoredBy?: mongoose.SchemaDefinitionProperty<Types.ObjectId | undefined, IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    restoredAt?: mongoose.SchemaDefinitionProperty<Date | undefined, IPost, mongoose.Document<unknown, {}, IPost, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IPost & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, IPost>;
export declare const PostModel: mongoose.Model<any, {}, {}, {}, any, any, any> | mongoose.Model<IPost, {}, {}, {}, mongoose.Document<unknown, {}, IPost, {}, mongoose.DefaultSchemaOptions> & IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IPost & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export type HPostDocument = HydratedDocument<IPost>;
//# sourceMappingURL=post.model.d.ts.map