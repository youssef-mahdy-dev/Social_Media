import { type CreateOptions, Model } from "mongoose";
import { type IUser } from "../models/user.model.js";
import { DatabaseRepository } from "./database.repository.js";
export declare class UserRepository extends DatabaseRepository<IUser> {
    protected readonly model: Model<IUser>;
    constructor(model: Model<IUser>);
    createUser({ data, options, }: {
        data: Partial<IUser>[];
        options?: CreateOptions;
    }): Promise<import("mongoose").Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
}
//# sourceMappingURL=user.repository.d.ts.map