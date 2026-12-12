import type { Model } from "mongoose";
import { DatabaseRepository } from "./database.repository.js";
import type { IPost } from "../models/post.model.js";
export declare class postRepository extends DatabaseRepository<IPost> {
    protected readonly model: Model<IPost>;
    constructor(model: Model<IPost>);
}
//# sourceMappingURL=post.repository.d.ts.map