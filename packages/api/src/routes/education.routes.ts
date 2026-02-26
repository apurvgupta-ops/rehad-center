import { Router } from "express";
import { educationController } from "../controllers/education.controller";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";
import {
  createCategorySchema,
  updateCategorySchema,
  createEducationVideoSchema,
  updateEducationVideoSchema,
  publishVideoSchema,
} from "@rehab/shared";

const router = Router();

router.get("/categories", educationController.findAllCategories);
router.get("/categories/admin", requireAuth, educationController.findAllCategoriesAdmin);
router.get("/categories/:id", educationController.findCategoryById);

router.post(
  "/categories",
  requireAuth,
  validate(createCategorySchema),
  educationController.createCategory
);

router.put(
  "/categories/:id",
  requireAuth,
  validate(updateCategorySchema),
  educationController.updateCategory
);

router.delete(
  "/categories/:id",
  requireAuth,
  educationController.removeCategory
);

router.post(
  "/videos",
  requireAuth,
  validate(createEducationVideoSchema),
  educationController.createVideo
);

router.put(
  "/videos/:id",
  requireAuth,
  validate(updateEducationVideoSchema),
  educationController.updateVideo
);

router.patch(
  "/videos/:id/publish",
  requireAuth,
  validate(publishVideoSchema),
  educationController.publishVideo
);

router.delete("/videos/:id", requireAuth, educationController.removeVideo);

export default router;
