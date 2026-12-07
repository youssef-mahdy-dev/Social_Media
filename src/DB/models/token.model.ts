
import mongoose,{ Model, model, Schema, SchemaTypeOptions, type HydratedDocument, type Types } from "mongoose";

export interface IToken {
    jti:string;
    userId:Types.ObjectId;
    expiresIn:number
}

export const tokenSchema = new Schema<IToken>({
    jti:{
        type:String,
        required:true,
        unique:true
    },
    expiresIn:{
        type:Number,
        required:true
    },
    userId:{
        type:Schema.Types.ObjectId,
        required:true,
        ref:"User"
    }

},{
    timestamps:true
})

export const TokenModel: Model<IToken> =
 mongoose. models.Token || model<IToken>("Token", tokenSchema);


export type HTokenDocument = HydratedDocument<IToken>