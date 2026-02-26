import { Router } from "express";
import multer from "multer";
import { uploadController } from "../controllers/upload.controller";
import { requireAuth } from "../middleware/auth";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 500 * 1024 * 1024 },
});

const router = Router();

router.post(
  "/video",
  requireAuth,
  upload.single("video"),
  uploadController.uploadVideo
);

router.post(
  "/thumbnail",
  requireAuth,
  upload.single("thumbnail"),
  uploadController.uploadThumbnail
);

export default router;
