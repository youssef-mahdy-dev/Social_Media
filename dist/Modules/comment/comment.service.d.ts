import type { Request, Response } from "express";
declare class CommentService {
    private _userModel;
    private _postModel;
    private _commentModel;
    constructor();
    createComment: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
}
declare const _default: CommentService;
export default _default;
//# sourceMappingURL=comment.service.d.ts.map