import { z } from "zod";
import { VIDEO_STATUS } from "../constants";

export const createCategorySchema = z.object({
  name: z.string().min(1, "Category name is required").max(200),
  sortOrder: z.number().int().nonnegative().optional(),
});

export const updateCategorySchema = createCategorySchema.partial();

export const createEducationVideoSchema = z.object({
  categoryId: z.string().uuid(),
  title: z.string().min(1, "Title is required").max(200),
  description: z.string().optional(),
  videoUrl: z.string().url("Invalid video URL"),
  thumbnailUrl: z.string().url("Invalid thumbnail URL").optional(),
});

export const updateEducationVideoSchema = createEducationVideoSchema.partial();

export const publishVideoSchema = z.object({
  status: z.enum([VIDEO_STATUS.DRAFT, VIDEO_STATUS.PUBLISHED]),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
export type CreateEducationVideoInput = z.infer<typeof createEducationVideoSchema>;
export type UpdateEducationVideoInput = z.infer<typeof updateEducationVideoSchema>;
export type PublishVideoInput = z.infer<typeof publishVideoSchema>;
