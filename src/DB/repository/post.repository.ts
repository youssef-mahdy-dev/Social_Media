import type { Model } from "mongoose";
import { DatabaseRepository } from "./database.repository.js";
import type { IPost } from "../models/post.model.js";

export class postRepository extends DatabaseRepository<IPost>{
    constructor(protected override readonly model:Model<IPost>){
        super(model)
    }
}