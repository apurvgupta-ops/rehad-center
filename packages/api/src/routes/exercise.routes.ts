import { Router } from "express";
import { exerciseController } from "../controllers/exercise.controller";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import { createExerciseSchema, updateExerciseSchema } from "@rehab/shared";

const router = Router();

router.get("/", exerciseController.findAll);
router.get("/:id", exerciseController.findById);

router.post(
  "/",
  requireAuth,
  validate(createExerciseSchema),
  exerciseController.create
);

router.put(
  "/:id",
  requireAuth,
  validate(updateExerciseSchema),
  exerciseController.update
);

router.delete("/:id", requireAuth, exerciseController.remove);

export default router;
