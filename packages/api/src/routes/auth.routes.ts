import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { validate } from "../middleware/validate";
import { loginSchema } from "@rehab/shared";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.post("/login", validate(loginSchema), authController.login);
router.post("/logout", requireAuth, authController.logout);

export default router;
