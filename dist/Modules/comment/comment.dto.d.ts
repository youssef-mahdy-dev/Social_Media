import * as z from "zod";
import type { createCommentSchema } from "./comment.validation.js";
export type ICommentDTO = z.infer<typeof createCommentSchema.body>;
//# sourceMappingURL=comment.dto.d.ts.map