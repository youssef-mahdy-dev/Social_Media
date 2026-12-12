import type { Request, Response } from "express";
declare class UserService {
    private _userModel;
    getProfile: (req: Request, res: Response) => Promise<Response>;
    logout: (req: Request, res: Response) => Promise<Response>;
    profileImage: (req: Request, res: Response) => Promise<Response>;
    coverImages: (req: Request, res: Response) => Promise<Response>;
}
declare const _default: UserService;
export default _default;
//# sourceMappingURL=user.service.d.ts.map