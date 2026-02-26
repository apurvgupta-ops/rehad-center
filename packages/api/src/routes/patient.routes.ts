import { Router } from "express";
import { patientController } from "../controllers/patient.controller";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import {
  createPatientSchema,
  updatePatientSchema,
  assignProgramSchema,
} from "@rehab/shared";

const router = Router();

router.get("/", requireAuth, patientController.findAll);
router.get("/:id", requireAuth, patientController.findById);

router.post(
  "/",
  requireAuth,
  validate(createPatientSchema),
  patientController.create
);

router.put(
  "/:id",
  requireAuth,
  validate(updatePatientSchema),
  patientController.update
);

router.post(
  "/:id/assign-program",
  requireAuth,
  validate(assignProgramSchema),
  patientController.assignProgram
);

router.patch("/:id/discharge", requireAuth, patientController.discharge);

export default router;
