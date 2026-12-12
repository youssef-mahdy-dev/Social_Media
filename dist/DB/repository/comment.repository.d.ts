import { Model } from "mongoose";
import type { IComment } from "../models/comment.model.js";
import { DatabaseRepository } from "./database.repository.js";
export declare class CommentRepository extends DatabaseRepository<IComment> {
    protected readonly model: Model<IComment>;
    constructor(model: Model<IComment>);
}
//# sourceMappingURL=comment.repository.d.ts.map