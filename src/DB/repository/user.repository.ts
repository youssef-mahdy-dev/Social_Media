
import { type CreateOptions, Model } from "mongoose";

import { type IUser } from "../models/user.model.js";
import { DatabaseRepository } from "./database.repository.js";
import { BadRequestException } from "../../utils/response/error.response.js"

export class UserRepository extends DatabaseRepository<IUser> {
    constructor(protected override readonly model: Model<IUser>) {
        super(model);
    }

    async createUser({
        data = [],
        options = {},
    }: {
        data: Partial<IUser>[];
        options?: CreateOptions;
    }) {
        const [user] = (await this.create({ data, options })) || [];

        if (!user) {
            throw new BadRequestException("Fail to Signup");
        }

        return user;
    }
}
