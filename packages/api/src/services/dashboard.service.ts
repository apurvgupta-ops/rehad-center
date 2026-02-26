import { prisma } from "@rehab/db";

export const dashboardService = {
  async getStats() {
    const [
      totalPrograms,
      totalExercises,
      totalVideos,
      totalPatients,
      activePatients,
    ] = await Promise.all([
      prisma.program.count(),
      prisma.exercise.count(),
      prisma.educationVideo.count(),
      prisma.patient.count(),
      prisma.patient.count({ where: { status: "active" } }),
    ]);

    return {
      totalPrograms,
      totalExercises,
      totalVideos,
      totalPatients,
      activePatients,
    };
  },
};
