import type { Request, Response, NextFunction } from "express";
import { uploadService } from "../services/upload.service";
import { sendSuccess, sendError } from "../utils/response";

export const uploadController = {
  async uploadVideo(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.file) return sendError(res, "No video file provided", 400);
      const result = await uploadService.uploadVideo(req.file);
      sendSuccess(res, result, "Video uploaded", 201);
    } catch (err) {
      next(err);
    }
  },

  async uploadThumbnail(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.file) return sendError(res, "No image file provided", 400);
      const result = await uploadService.uploadThumbnail(req.file);
      sendSuccess(res, result, "Thumbnail uploaded", 201);
    } catch (err) {
      next(err);
    }
  },
};
