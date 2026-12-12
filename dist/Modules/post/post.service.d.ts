import { AvailabilityEnum } from "../../DB/models/post.model.js";
import type { Request, Response } from "express";
declare class PostService {
    private _userModel;
    private _postModel;
    createPost: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    likePost: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
    getAllPosts: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
}
export declare const postAvailability: (req: Request) => ({
    availability: AvailabilityEnum;
    createdBy?: never;
    tags?: never;
} | {
    availability: AvailabilityEnum;
    createdBy: import("mongoose").Types.ObjectId | undefined;
    tags?: never;
} | {
    availability: AvailabilityEnum;
    createdBy: {
        $in: (import("mongoose").Types.ObjectId | undefined)[];
    };
    tags?: never;
} | {
    createdBy?: never;
    availability: AvailabilityEnum;
    tags: {
        $in: import("mongoose").Types.ObjectId | undefined;
    };
})[];
declare const _default: PostService;
export default _default;
//# sourceMappingURL=post.service.d.ts.map