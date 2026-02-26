import { prisma } from "@rehab/db";
import { AppError } from "../middleware/errorHandler";
import { generatePatientCode } from "../utils/patientCodeGenerator";
import type {
  CreatePatientInput,
  UpdatePatientInput,
  AssignProgramInput,
} from "@rehab/shared";

export const patientService = {
  async findAll(filters?: { status?: string; surgeryType?: string }) {
    const where: Record<string, string> = {};
    if (filters?.status) where.status = filters.status;
    if (filters?.surgeryType) where.surgeryType = filters.surgeryType;

    return prisma.patient.findMany({
      where,
      include: {
        assignedPrograms: { include: { program: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  },

  async findById(id: string) {
    const patient = await prisma.patient.findUnique({
      where: { id },
      include: {
        assignedPrograms: { include: { program: true } },
      },
    });
    if (!patient) throw new AppError(404, "Patient not found");
    return patient;
  },

  async findByCode(patientCode: string) {
    const patient = await prisma.patient.findUnique({
      where: { patientCode },
      include: {
        assignedPrograms: { include: { program: true } },
      },
    });
    if (!patient) throw new AppError(404, "Invalid patient code");
    if (patient.status === "discharged") {
      throw new AppError(403, "Patient has been discharged");
    }
    return patient;
  },

  async create(input: CreatePatientInput) {
    const patientCode = generatePatientCode();
    return prisma.patient.create({
      data: {
        ...input,
        admissionDate: new Date(input.admissionDate),
        patientCode,
      },
    });
  },

  async update(id: string, input: UpdatePatientInput) {
    await this.findById(id);
    const data: Record<string, unknown> = { ...input };
    if (input.admissionDate) {
      data.admissionDate = new Date(input.admissionDate);
    }
    return prisma.patient.update({ where: { id }, data });
  },

  async assignProgram(id: string, input: AssignProgramInput) {
    const patient = await this.findById(id);

    const program = await prisma.program.findUnique({
      where: { id: input.programId },
    });
    if (!program) throw new AppError(404, "Program not found");

    const existing = await prisma.patientProgram.findUnique({
      where: {
        patientId_programId: {
          patientId: patient.id,
          programId: program.id,
        },
      },
    });
    if (existing) throw new AppError(409, "Program already assigned");

    await prisma.patientProgram.create({
      data: { patientId: id, programId: input.programId },
    });

    return this.findById(id);
  },

  async discharge(id: string) {
    await this.findById(id);

    await prisma.tVSession.updateMany({
      where: { patientId: id, status: "linked" },
      data: { status: "expired" },
    });

    return prisma.patient.update({
      where: { id },
      data: { status: "discharged" },
    });
  },
};
