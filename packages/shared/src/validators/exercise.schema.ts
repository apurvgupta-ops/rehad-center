import { z } from "zod";
import { CONDITIONS } from "../constants";

export const createExerciseSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  condition: z.enum([CONDITIONS.HIP, CONDITIONS.KNEE]),
  description: z.string().min(1, "Description is required"),
  videoUrl: z.string().url("Invalid video URL"),
  thumbnailUrl: z.string().url("Invalid thumbnail URL").optional(),
  tips: z.string().optional(),
});

export const updateExerciseSchema = createExerciseSchema.partial();

export type CreateExerciseInput = z.infer<typeof createExerciseSchema>;
export type UpdateExerciseInput = z.infer<typeof updateExerciseSchema>;
