import { z } from "zod";

export const validatePatientCodeSchema = z.object({
  patientCode: z.string().min(1, "Patient code is required"),
});

export const linkSessionSchema = z.object({
  sessionToken: z.string().min(1, "Session token is required"),
  patientCode: z.string().min(1, "Patient code is required"),
});

export type ValidatePatientCodeInput = z.infer<typeof validatePatientCodeSchema>;
export type LinkSessionInput = z.infer<typeof linkSessionSchema>;
