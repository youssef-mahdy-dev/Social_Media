import type { Request, Response } from "express";
declare class AuthenticationService {
    private _userModel;
    constructor();
    signup: (req: Request, res: Response) => Promise<Response>;
    login: (req: Request, res: Response) => Promise<Response>;
    refreshToken: (req: Request, res: Response) => Promise<void>;
    confirmEmail: (req: Request, res: Response) => Promise<Response>;
    forgetPassword: (req: Request, res: Response) => Promise<void>;
    resendConfirmationOtp: (req: Request, res: Response) => Promise<void>;
    resetPassword: (req: Request, res: Response) => Promise<void>;
}
declare const _default: AuthenticationService;
export default _default;
//# sourceMappingURL=auth.service.d.ts.map