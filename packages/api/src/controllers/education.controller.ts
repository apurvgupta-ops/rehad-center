import type { Request, Response, NextFunction } from "express";
import { educationService } from "../services/education.service";
import { sendSuccess } from "../utils/response";

export const educationController = {
  async findAllCategories(req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await educationService.findAllCategories();
      sendSuccess(res, categories);
    } catch (err) {
      next(err);
    }
  },

  async findAllCategoriesAdmin(req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await educationService.findAllCategoriesAdmin();
      sendSuccess(res, categories);
    } catch (err) {
      next(err);
    }
  },

  async findCategoryById(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await educationService.findCategoryById(req.params.id);
      sendSuccess(res, category);
    } catch (err) {
      next(err);
    }
  },

  async createCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await educationService.createCategory(req.body);
      sendSuccess(res, category, "Category created", 201);
    } catch (err) {
      next(err);
    }
  },

  async updateCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const category = await educationService.updateCategory(req.params.id, req.body);
      sendSuccess(res, category, "Category updated");
    } catch (err) {
      next(err);
    }
  },

  async removeCategory(req: Request, res: Response, next: NextFunction) {
    try {
      await educationService.removeCategory(req.params.id);
      sendSuccess(res, null, "Category deleted");
    } catch (err) {
      next(err);
    }
  },

  async createVideo(req: Request, res: Response, next: NextFunction) {
    try {
      const video = await educationService.createVideo(req.body);
      sendSuccess(res, video, "Video created", 201);
    } catch (err) {
      next(err);
    }
  },

  async updateVideo(req: Request, res: Response, next: NextFunction) {
    try {
      const video = await educationService.updateVideo(req.params.id, req.body);
      sendSuccess(res, video, "Video updated");
    } catch (err) {
      next(err);
    }
  },

  async publishVideo(req: Request, res: Response, next: NextFunction) {
    try {
      const video = await educationService.publishVideo(req.params.id, req.body);
      sendSuccess(res, video, "Video status updated");
    } catch (err) {
      next(err);
    }
  },

  async removeVideo(req: Request, res: Response, next: NextFunction) {
    try {
      await educationService.removeVideo(req.params.id);
      sendSuccess(res, null, "Video deleted");
    } catch (err) {
      next(err);
    }
  },
};
