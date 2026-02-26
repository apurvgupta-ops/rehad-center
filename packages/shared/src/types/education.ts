import type { VideoStatus } from "../constants";

export interface EducationCategory {
  id: string;
  name: string;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface EducationCategoryWithVideos extends EducationCategory {
  videos: EducationVideo[];
}

export interface EducationVideo {
  id: string;
  categoryId: string;
  title: string;
  description: string | null;
  videoUrl: string;
  thumbnailUrl: string | null;
  status: VideoStatus;
  createdAt: Date;
  updatedAt: Date;
}
