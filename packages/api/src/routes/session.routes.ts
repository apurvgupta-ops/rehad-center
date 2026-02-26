import { Router } from "express";
import { sessionController } from "../controllers/session.controller";
import { validate } from "../middleware/validate";
import {
  validatePatientCodeSchema,
  linkSessionSchema,
} from "@rehab/shared";

const router = Router();

router.post("/create", sessionController.createSession);

router.post(
  "/validate-code",
  validate(validatePatientCodeSchema),
  sessionController.validateCode
);

router.post(
  "/link",
  validate(linkSessionSchema),
  sessionController.linkSession
);

router.get("/:token", sessionController.getSession);
router.post("/:token/end", sessionController.endSession);
router.post("/:token/heartbeat", sessionController.heartbeat);

export default router;
