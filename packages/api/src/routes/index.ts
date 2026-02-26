import { Router } from "express";
import authRoutes from "./auth.routes";
import programRoutes from "./program.routes";
import exerciseRoutes from "./exercise.routes";
import educationRoutes from "./education.routes";
import patientRoutes from "./patient.routes";
import sessionRoutes from "./session.routes";
import uploadRoutes from "./upload.routes";
import { dashboardController } from "../controllers/dashboard.controller";
import { requireAuth } from "../middleware/auth";

const router = Router();

router.use("/auth", authRoutes);
router.use("/programs", programRoutes);
router.use("/exercises", exerciseRoutes);
router.use("/education", educationRoutes);
router.use("/patients", patientRoutes);
router.use("/sessions", sessionRoutes);
router.use("/upload", uploadRoutes);

router.get("/dashboard/stats", requireAuth, dashboardController.getStats);

export default router;
