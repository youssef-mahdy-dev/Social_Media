import * as z from "zod";
import { confirmEmailSchema, forgetPasswordSchema, loginSchema, signUpSchema } from "./auth.validation.js";
export type ISignUpDTO = z.infer<typeof signUpSchema.body>;
export type ILoginDTO = z.infer<typeof loginSchema.body>;
export type IConfirmEmailDTO = z.infer<typeof confirmEmailSchema.body>;
export type IForgetPasswordDTO = z.infer<typeof forgetPasswordSchema.body>;
//# sourceMappingURL=auth.dto.d.ts.map