import { Model } from "mongoose";
import { DatabaseRepository } from "./database.repository.js";
export class CommentRepository extends DatabaseRepository {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
//# sourceMappingURL=comment.repository.js.map