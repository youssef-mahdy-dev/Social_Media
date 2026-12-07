
import { Router } from "express";
import authService from "./auth.service.js";
import { validation } from "../../Middlewares/validation.middleware.js";
import {
   
    confirmEmailSchema,
    signUpSchema,
} from "./auth.validation.js";
import { authentication } from "../../Middlewares/authentication.middleware.js";
import { RoleEnum } from "../../DB/models/user.model.js";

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
