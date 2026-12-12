import { Model } from "mongoose";
import { DatabaseRepository } from "./database.repository.js";
export class TokenRepository extends DatabaseRepository {
    model;
    constructor(model) {
        super(model);
        this.model = model;
    }
}
//# sourceMappingURL=token.repository.js.map