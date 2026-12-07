import { Model } from "mongoose";
import { DatabaseRepository } from "./database.repository.js";
import type { IToken } from "../models/token.model.js";
export declare class TokenRepository extends DatabaseRepository<IToken> {
    protected readonly model: Model<IToken>;
    constructor(model: Model<IToken>);
}
//# sourceMappingURL=token.repository.d.ts.map