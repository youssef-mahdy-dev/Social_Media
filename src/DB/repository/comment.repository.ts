import { Model } from "mongoose";
import type { IComment } from "../models/comment.model.js";
import { DatabaseRepository } from "./database.repository.js";

export class CommentRepository extends DatabaseRepository<IComment> {
  constructor(protected override readonly model: Model<IComment>) {
    super(model);
  }
}