import { Model } from "mongoose";
import { DatabaseRepository } from "./database.repository.js";
import type { IToken } from "../models/token.model.js";


export class TokenRepository extends DatabaseRepository<IToken>{
    constructor(protected override readonly model:Model<IToken> ){
        super(model)
    }
}