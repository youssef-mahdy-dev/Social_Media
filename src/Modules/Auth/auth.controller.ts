
import { Router } from "express";
import authService from "./auth.service.js";
import { validation } from "../../Middlewares/validation.middleware.js";
import {
   
    confirmEmailSchema,
    forgetPasswordSchema,
    resendConfirmationOtpSchema,
    resetPasswordSchema,
    signUpSchema,
} from "./auth.validation.js";
import { authentication } from "../../Middlewares/authentication.middleware.js";
import { RoleEnum } from "../../DB/models/user.model.js";
import { otpRequestLimiter } from "../../utils/rate-limit/otp.limiter.js";
import { TokenTypeEnum } from "../../utils/token/token.js";

const router: Router = Router();

router.post(
    "/signup",
    validation(signUpSchema),
    authService.signup
);

router.post("/login", authService.login);

router.patch(
    "/confirm-email",
    validation(confirmEmailSchema),
    authService.confirmEmail
);

router.patch(
"/forget-password",
otpRequestLimiter,
validation(forgetPasswordSchema),
authService.forgetPassword
);

router.post(
"/resend-confirm-otp",
otpRequestLimiter,
validation(resendConfirmationOtpSchema),
authService.resendConfirmationOtp
);

router.patch(
"/reset-password",
otpRequestLimiter,
validation(resetPasswordSchema),
authService.resetPassword
);


router.post(
"/refresh-token",
authentication({
tokenType: TokenTypeEnum.REFRESH,
accessRoles: [RoleEnum.USER, RoleEnum.ADMIN],
}),
authService.refreshToken
);
router.get(
  "/test-auth",
  authentication({
    accessRoles: [RoleEnum.USER],
  }),
  (req, res) => {
    return res.status(200).json({
      message: "Authenticated Successfully",
      user: req.user,
      decoded: req.decoded,
    });
  }
);

export default router;
