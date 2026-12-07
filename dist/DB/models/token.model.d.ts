import mongoose, { Model, Schema, type HydratedDocument, type Types } from "mongoose";
export interface IToken {
    jti: string;
    userId: Types.ObjectId;
    expiresIn: number;
}
export declare const tokenSchema: Schema<IToken, Model<IToken, any, any, any, any, any, IToken & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, IToken, mongoose.Document<unknown, {}, IToken, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<IToken & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    jti?: mongoose.SchemaDefinitionProperty<string, IToken, mongoose.Document<unknown, {}, IToken, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IToken & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    userId?: mongoose.SchemaDefinitionProperty<Types.ObjectId, IToken, mongoose.Document<unknown, {}, IToken, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IToken & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
    expiresIn?: mongoose.SchemaDefinitionProperty<number, IToken, mongoose.Document<unknown, {}, IToken, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<IToken & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>>;
}, IToken>;
export declare const TokenModel: Model<IToken>;
export type HTokenDocument = HydratedDocument<IToken>;
//# sourceMappingURL=token.model.d.ts.map