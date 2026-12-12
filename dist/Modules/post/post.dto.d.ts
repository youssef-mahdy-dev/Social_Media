import type { createPostSchema } from "./post.validation.js";
import z from "zod";
export type IPostDTO = z.infer<typeof createPostSchema.body>;
//# sourceMappingURL=post.dto.d.ts.map