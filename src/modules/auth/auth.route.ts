import { Router } from "express";
import { userLoginController, userRegisterController } from "./auth.controller";
import { refreshToken } from "../../middleware/jwtHelper";

const router = Router();
router.post("/signup", userRegisterController);
router.post("/login", userLoginController);
router.post("/refresh", refreshToken);

export default router;
