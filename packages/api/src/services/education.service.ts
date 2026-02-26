import { prisma } from "@rehab/db";
import { AppError } from "../middleware/errorHandler";
import type {
  CreateCategoryInput,
  UpdateCategoryInput,
  CreateEducationVideoInput,
  UpdateEducationVideoInput,
  PublishVideoInput,
} from "@rehab/shared";

export const educationService = {
  async findAllCategories() {
    return prisma.educationCategory.findMany({
      include: {
        videos: { where: { status: "published" }, orderBy: { createdAt: "asc" } },
        _count: { select: { videos: true } },
      },
      orderBy: { sortOrder: "asc" },
    });
  },

  async findAllCategoriesAdmin() {
    return prisma.educationCategory.findMany({
      include: {
        videos: { orderBy: { createdAt: "asc" } },
        _count: { select: { videos: true } },
      },
      orderBy: { sortOrder: "asc" },
    });
  },

  async findCategoryById(id: string) {
    const category = await prisma.educationCategory.findUnique({
      where: { id },
      include: { videos: { orderBy: { createdAt: "asc" } } },
    });
    if (!category) throw new AppError(404, "Category not found");
    return category;
  },

  async createCategory(input: CreateCategoryInput) {
    return prisma.educationCategory.create({ data: input });
  },

  async updateCategory(id: string, input: UpdateCategoryInput) {
    await this.findCategoryById(id);
    return prisma.educationCategory.update({ where: { id }, data: input });
  },

  async removeCategory(id: string) {
    await this.findCategoryById(id);
    return prisma.educationCategory.delete({ where: { id } });
  },

  async findVideoById(id: string) {
    const video = await prisma.educationVideo.findUnique({ where: { id } });
    if (!video) throw new AppError(404, "Education video not found");
    return video;
  },

  async createVideo(input: CreateEducationVideoInput) {
    await this.findCategoryById(input.categoryId);
    return prisma.educationVideo.create({ data: input });
  },

  async updateVideo(id: string, input: UpdateEducationVideoInput) {
    await this.findVideoById(id);
    return prisma.educationVideo.update({ where: { id }, data: input });
  },

  async publishVideo(id: string, input: PublishVideoInput) {
    await this.findVideoById(id);
    return prisma.educationVideo.update({
      where: { id },
      data: { status: input.status },
    });
  },

  async removeVideo(id: string) {
    await this.findVideoById(id);
    return prisma.educationVideo.delete({ where: { id } });
  },
};
