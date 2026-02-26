import { Router } from "express";
import { programController } from "../controllers/program.controller";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import {
  createProgramSchema,
  updateProgramSchema,
  addExercisesToProgramSchema,
  publishProgramSchema,
} from "@rehab/shared";

const router = Router();

router.get("/", programController.findAll);
router.get("/:id", programController.findById);

router.post(
  "/",
  requireAuth,
  validate(createProgramSchema),
  programController.create
);

router.put(
  "/:id",
  requireAuth,
  validate(updateProgramSchema),
  programController.update
);

router.put(
  "/:id/exercises",
  requireAuth,
  validate(addExercisesToProgramSchema),
  programController.addExercises
);

router.patch(
  "/:id/publish",
  requireAuth,
  validate(publishProgramSchema),
  programController.publish
);

router.delete("/:id", requireAuth, programController.remove);

export default router;
