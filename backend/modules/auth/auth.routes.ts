import requireAuth from "../../middleware/auth.middleware.js";
import * as authController from "./auth.controller.js";
import { Router } from "express";

const router: Router = Router();

router.post("/login", authController.login);
router.post("/logout", authController.logout);
router.get("/me", requireAuth, authController.me);

export default router;
