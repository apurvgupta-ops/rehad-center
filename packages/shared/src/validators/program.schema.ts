import { z } from "zod";
import { CONDITIONS, STAGES, PROGRAM_STATUS } from "../constants";

export const createProgramSchema = z.object({
  name: z.string().min(1, "Program name is required").max(200),
  condition: z.enum([CONDITIONS.HIP, CONDITIONS.KNEE]),
  stageLabel: z.enum([STAGES.DAY_1_2, STAGES.WEEK_1, STAGES.WEEK_2, STAGES.DISCHARGE]),
  estimatedDuration: z.number().int().positive("Duration must be positive"),
});

export const updateProgramSchema = createProgramSchema.partial();

export const addExercisesToProgramSchema = z.object({
  exercises: z
    .array(
      z.object({
        exerciseId: z.string().uuid(),
        sequenceOrder: z.number().int().positive(),
      })
    )
    .min(1, "At least one exercise is required"),
});

export const publishProgramSchema = z.object({
  status: z.enum([PROGRAM_STATUS.DRAFT, PROGRAM_STATUS.PUBLISHED]),
});

export type CreateProgramInput = z.infer<typeof createProgramSchema>;
export type UpdateProgramInput = z.infer<typeof updateProgramSchema>;
export type AddExercisesInput = z.infer<typeof addExercisesToProgramSchema>;
export type PublishProgramInput = z.infer<typeof publishProgramSchema>;
