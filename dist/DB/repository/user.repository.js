import { Model } from "mongoose";
import {} from "../models/user.model.js";
import { DatabaseRepository } from "./database.repository.js";
import { BadRequestException } from "../../utils/response/error.response.js";
export class UserRepository extends DatabaseRepository {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
    async createUser({ data = [], options = {}, }) {
        const [user] = (await this.create({ data, options })) || [];
        if (!user) {
            throw new BadRequestException("Fail to Signup");
        }
        return user;
    }
}
//# sourceMappingURL=user.repository.js.map