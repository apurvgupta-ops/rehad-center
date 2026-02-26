import { z } from "zod";
import { CONDITIONS, STAGES } from "../constants";

export const createPatientSchema = z.object({
  name: z.string().max(200).optional(),
  surgeryType: z.enum([CONDITIONS.HIP, CONDITIONS.KNEE]),
  admissionDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid date format",
  }),
  recoveryStage: z.enum([
    STAGES.DAY_1_2,
    STAGES.WEEK_1,
    STAGES.WEEK_2,
    STAGES.DISCHARGE,
  ]),
});

export const assignProgramSchema = z.object({
  programId: z.string().uuid(),
});

export const updatePatientSchema = createPatientSchema.partial();

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>;
export type AssignProgramInput = z.infer<typeof assignProgramSchema>;
