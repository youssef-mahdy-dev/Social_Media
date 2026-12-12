import type { logoutSchema } from "./user.validation.js";
import z from "zod";
export type ILogoutDTO = z.infer<typeof logoutSchema.body>;
//# sourceMappingURL=user.dto.d.ts.map