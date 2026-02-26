import type { Request, Response, NextFunction } from "express";
import { patientService } from "../services/patient.service";
import { sendSuccess } from "../utils/response";

export const patientController = {
  async findAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { status, surgeryType } = req.query;
      const patients = await patientService.findAll({
        status: status as string,
        surgeryType: surgeryType as string,
      });
      sendSuccess(res, patients);
    } catch (err) {
      next(err);
    }
  },

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const patient = await patientService.findById(req.params.id);
      sendSuccess(res, patient);
    } catch (err) {
      next(err);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const patient = await patientService.create(req.body);
      sendSuccess(res, patient, "Patient created", 201);
    } catch (err) {
      next(err);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const patient = await patientService.update(req.params.id, req.body);
      sendSuccess(res, patient, "Patient updated");
    } catch (err) {
      next(err);
    }
  },

  async assignProgram(req: Request, res: Response, next: NextFunction) {
    try {
      const patient = await patientService.assignProgram(req.params.id, req.body);
      sendSuccess(res, patient, "Program assigned");
    } catch (err) {
      next(err);
    }
  },

  async discharge(req: Request, res: Response, next: NextFunction) {
    try {
      const patient = await patientService.discharge(req.params.id);
      sendSuccess(res, patient, "Patient discharged");
    } catch (err) {
      next(err);
    }
  },
};
