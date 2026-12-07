import { type NextFunction, type Request, type Response } from "express";
import { TokenTypeEnum } from "../utils/token/token.js";
import { RoleEnum } from "../DB/models/user.model.js";
interface IAuthentication {
    tokenType?: TokenTypeEnum;
    accessRoles?: RoleEnum[];
}
export declare const authentication: ({ tokenType, accessRoles, }: IAuthentication) => (req: Request, res: Response, next: NextFunction) => Promise<void>;
export {};
//# sourceMappingURL=authentication.middleware.d.ts.map