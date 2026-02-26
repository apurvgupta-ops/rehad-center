import { prisma } from "@rehab/db";
import { AppError } from "../middleware/errorHandler";
import { generateSessionData } from "../utils/qrGenerator";
import { env } from "../config/env";

export const sessionService = {
  async createSession() {
    const { sessionToken, qrPayload } = generateSessionData();

    const session = await prisma.tVSession.create({
      data: {
        sessionToken,
        qrPayload,
        status: "pending",
      },
    });

    return {
      sessionId: session.id,
      sessionToken: session.sessionToken,
      qrPayload: session.qrPayload,
    };
  },

  async linkSession(sessionToken: string, patientCode: string) {
    const session = await prisma.tVSession.findUnique({
      where: { sessionToken },
    });

    if (!session) throw new AppError(404, "Session not found");
    if (session.status === "linked") {
      throw new AppError(409, "Session already linked to a patient");
    }
    if (session.status === "expired") {
      throw new AppError(410, "Session has expired");
    }

    const patient = await prisma.patient.findUnique({
      where: { patientCode },
    });

    if (!patient) throw new AppError(404, "Invalid patient code");
    if (patient.status === "discharged") {
      throw new AppError(403, "Patient has been discharged");
    }

    const updatedSession = await prisma.tVSession.update({
      where: { id: session.id },
      data: {
        patientId: patient.id,
        status: "linked",
        lastActivity: new Date(),
      },
      include: { patient: true },
    });

    return updatedSession;
  },

  async getSessionByToken(sessionToken: string) {
    const session = await prisma.tVSession.findUnique({
      where: { sessionToken },
      include: {
        patient: {
          include: {
            assignedPrograms: {
              include: {
                program: {
                  include: {
                    exercises: {
                      include: { exercise: true },
                      orderBy: { sequenceOrder: "asc" },
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!session) throw new AppError(404, "Session not found");
    return session;
  },

  async endSession(sessionToken: string) {
    const session = await prisma.tVSession.findUnique({
      where: { sessionToken },
    });

    if (!session) throw new AppError(404, "Session not found");

    return prisma.tVSession.update({
      where: { id: session.id },
      data: { status: "expired", patientId: null },
    });
  },

  async updateActivity(sessionToken: string) {
    return prisma.tVSession.update({
      where: { sessionToken },
      data: { lastActivity: new Date() },
    });
  },

  async expireInactiveSessions() {
    const timeout = env.SESSION_TIMEOUT_MINUTES;
    const cutoff = new Date(Date.now() - timeout * 60 * 1000);

    const result = await prisma.tVSession.updateMany({
      where: {
        status: "linked",
        lastActivity: { lt: cutoff },
      },
      data: { status: "expired", patientId: null },
    });

    return result.count;
  },
};
