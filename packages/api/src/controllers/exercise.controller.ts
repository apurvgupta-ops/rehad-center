import type { Request, Response, NextFunction } from "express";
import { exerciseService } from "../services/exercise.service";
import { sendSuccess } from "../utils/response";

export const exerciseController = {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { condition, search } = req.query;
      const exercises = await exerciseService.findAll({
        condition: condition as string,
        search: search as string,
      });
      sendSuccess(res, exercises);
    } catch (err) {
      next(err);
    }
  },

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const exercise = await exerciseService.findById(req.params.id);
      sendSuccess(res, exercise);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const exercise = await exerciseService.create(req.body);
      sendSuccess(res, exercise, "Exercise created", 201);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const exercise = await exerciseService.update(req.params.id, req.body);
      sendSuccess(res, exercise, "Exercise updated");
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await exerciseService.remove(req.params.id);
      sendSuccess(res, null, "Exercise deleted");
    } catch (err) {
      next(err);
    }
  },
};
