import { prisma } from "@rehab/db";
import { AppError } from "../middleware/errorHandler";
import type {
  CreateProgramInput,
  UpdateProgramInput,
  AddExercisesInput,
  PublishProgramInput,
} from "@rehab/shared";

export const programService = {
  async findAll(filters?: { condition?: string; status?: string }) {
    const where: Record<string, string> = {};
    if (filters?.condition) where.condition = filters.condition;
    if (filters?.status) where.status = filters.status;

    return prisma.program.findMany({
      where,
      include: {
        exercises: {
          include: { exercise: true },
          orderBy: { sequenceOrder: "asc" },
        },
        _count: { select: { exercises: true } },
      },
      orderBy: { sortOrder: "asc" },
    });
  },

  async findById(id: string) {
    const program = await prisma.program.findUnique({
      where: { id },
      include: {
        exercises: {
          include: { exercise: true },
          orderBy: { sequenceOrder: "asc" },
        },
      },
    });

    if (!program) throw new AppError(404, "Program not found");
    return program;
  },

  async create(input: CreateProgramInput) {
    return prisma.program.create({ data: input });
  },

  async update(id: string, input: UpdateProgramInput) {
    await this.findById(id);
    return prisma.program.update({ where: { id }, data: input });
  },

  async addExercises(id: string, input: AddExercisesInput) {
    const program = await this.findById(id);

    for (const ex of input.exercises) {
      const exercise = await prisma.exercise.findUnique({
        where: { id: ex.exerciseId },
      });
      if (!exercise) {
        throw new AppError(404, `Exercise ${ex.exerciseId} not found`);
      }
      if (exercise.condition !== program.condition) {
        throw new AppError(
          400,
          `Exercise "${exercise.title}" condition (${exercise.condition}) does not match program condition (${program.condition})`
        );
      }
    }

    await prisma.programExercise.deleteMany({ where: { programId: id } });

    await prisma.programExercise.createMany({
      data: input.exercises.map((ex) => ({
        programId: id,
        exerciseId: ex.exerciseId,
        sequenceOrder: ex.sequenceOrder,
      })),
    });

    return this.findById(id);
  },

  async publish(id: string, input: PublishProgramInput) {
    const program = await this.findById(id);

    if (
      input.status === "published" &&
      program.exercises.length === 0
    ) {
      throw new AppError(400, "Cannot publish a program with no exercises");
    }

    return prisma.program.update({
      where: { id },
      data: { status: input.status },
    });
  },

  async remove(id: string) {
    await this.findById(id);
    return prisma.program.delete({ where: { id } });
  },
};
