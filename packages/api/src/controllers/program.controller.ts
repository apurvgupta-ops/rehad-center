import type { Request, Response, NextFunction } from "express";
import { programService } from "../services/program.service";
import { sendSuccess } from "../utils/response";

export const programController = {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { condition, status } = req.query;
      const programs = await programService.findAll({
        condition: condition as string,
        status: status as string,
      });
      sendSuccess(res, programs);
    } catch (err) {
      next(err);
    }
  },

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const program = await programService.findById(req.params.id);
      sendSuccess(res, program);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const program = await programService.create(req.body);
      sendSuccess(res, program, "Program created", 201);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const program = await programService.update(req.params.id, req.body);
      sendSuccess(res, program, "Program updated");
    } catch (err) {
      next(err);
    }
  },

  async addExercises(req: Request, res: Response, next: NextFunction) {
    try {
      const program = await programService.addExercises(req.params.id, req.body);
      sendSuccess(res, program, "Exercises updated");
    } catch (err) {
      next(err);
    }
  },

  async publish(req: Request, res: Response, next: NextFunction) {
    try {
      const program = await programService.publish(req.params.id, req.body);
      sendSuccess(res, program, "Program status updated");
    } catch (err) {
      next(err);
    }
  },

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await programService.remove(req.params.id);
      sendSuccess(res, null, "Program deleted");
    } catch (err) {
      next(err);
    }
  },
};
