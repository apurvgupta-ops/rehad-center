import type { Request, Response, NextFunction } from "express";
import { sessionService } from "../services/session.service";
import { patientService } from "../services/patient.service";
import { sendSuccess } from "../utils/response";

export const sessionController = {
  async createSession(_req: Request, res: Response, next: NextFunction) {
    try {
      const session = await sessionService.createSession();
      sendSuccess(res, session, "Session created", 201);
    } catch (err) {
      next(err);
    }
  },

  async validateCode(req: Request, res: Response, next: NextFunction) {
    try {
      const { patientCode } = req.body;
      const patient = await patientService.findByCode(patientCode);
      sendSuccess(res, {
        valid: true,
        patientName: patient.name,
        surgeryType: patient.surgeryType,
      });
    } catch (err) {
      next(err);
    }
  },

  async linkSession(req: Request, res: Response, next: NextFunction) {
    try {
      const { sessionToken, patientCode } = req.body;
      const session = await sessionService.linkSession(sessionToken, patientCode);
      sendSuccess(res, session, "Session linked successfully");
    } catch (err) {
      next(err);
    }
  },

  async getSession(req: Request, res: Response, next: NextFunction) {
    try {
      const session = await sessionService.getSessionByToken(
        req.params.token
      );
      sendSuccess(res, session);
    } catch (err) {
      next(err);
    }
  },

  async endSession(req: Request, res: Response, next: NextFunction) {
    try {
      await sessionService.endSession(req.params.token);
      sendSuccess(res, null, "Session ended");
    } catch (err) {
      next(err);
    }
  },

  async heartbeat(req: Request, res: Response, next: NextFunction) {
    try {
      await sessionService.updateActivity(req.params.token);
      sendSuccess(res, null, "Activity updated");
    } catch (err) {
      next(err);
    }
  },
};
