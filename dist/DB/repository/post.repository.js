import { DatabaseRepository } from "./database.repository.js";
export class postRepository extends DatabaseRepository {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
//# sourceMappingURL=post.repository.js.map