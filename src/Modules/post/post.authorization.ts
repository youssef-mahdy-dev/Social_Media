import { RoleEnum } from "../../DB/models/user.model.js";

export const endpoint = {
  createComment: [RoleEnum.USER, RoleEnum.ADMIN],
};