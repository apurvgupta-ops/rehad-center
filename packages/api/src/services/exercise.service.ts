import { prisma } from "@rehab/db";
import { AppError } from "../middleware/errorHandler";
import type { CreateExerciseInput, UpdateExerciseInput } from "@rehab/shared";

export const exerciseService = {
  async findAll(filters?: { condition?: string; search?: string }) {
    const where: Record<string, unknown> = {};
    if (filters?.condition) where.condition = filters.condition;
    if (filters?.search) {
      where.title = { contains: filters.search, mode: "insensitive" };
    }

    return prisma.exercise.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
  },

  async findById(id: string) {
    const exercise = await prisma.exercise.findUnique({ where: { id } });
    if (!exercise) throw new AppError(404, "Exercise not found");
    return exercise;
  },

  async create(input: CreateExerciseInput) {
    return prisma.exercise.create({ data: input });
  },

  async update(id: string, input: UpdateExerciseInput) {
    await this.findById(id);
    return prisma.exercise.update({ where: { id }, data: input });
  },

  async remove(id: string) {
    await this.findById(id);
    return prisma.exercise.delete({ where: { id } });
  },
};
