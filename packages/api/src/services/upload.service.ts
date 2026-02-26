import { supabaseAdmin } from "../config/supabase";
import { env } from "../config/env";
import { v4 as uuidv4 } from "uuid";
import path from "path";
import { AppError } from "../middleware/errorHandler";

const ALLOWED_VIDEO_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
];

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const MAX_VIDEO_SIZE = 50 * 1024 * 1024; // 50MB (Supabase free tier limit)
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

export const uploadService = {
  async uploadVideo(file: Express.Multer.File) {
    if (!ALLOWED_VIDEO_TYPES.includes(file.mimetype)) {
      throw new AppError(
        400,
        `Invalid video type: ${file.mimetype}. Allowed: ${ALLOWED_VIDEO_TYPES.join(", ")}`
      );
    }
    if (file.size > MAX_VIDEO_SIZE) {
      throw new AppError(400, "Video file exceeds 50MB limit");
    }

    const ext = path.extname(file.originalname) || ".mp4";
    const fileName = `${uuidv4()}${ext}`;

    const { error } = await supabaseAdmin.storage
      .from(env.STORAGE_BUCKET_VIDEOS)
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });

    if (error) {
      throw new AppError(500, `Video upload failed: ${error.message}`);
    }

    const { data: urlData } = supabaseAdmin.storage
      .from(env.STORAGE_BUCKET_VIDEOS)
      .getPublicUrl(fileName);

    return { url: urlData.publicUrl, key: fileName };
  },

  async uploadThumbnail(file: Express.Multer.File) {
    if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
      throw new AppError(
        400,
        `Invalid image type: ${file.mimetype}. Allowed: ${ALLOWED_IMAGE_TYPES.join(", ")}`
      );
    }
    if (file.size > MAX_IMAGE_SIZE) {
      throw new AppError(400, "Image file exceeds 5MB limit");
    }

    const ext = path.extname(file.originalname) || ".jpg";
    const fileName = `${uuidv4()}${ext}`;

    const { error } = await supabaseAdmin.storage
      .from(env.STORAGE_BUCKET_THUMBNAILS)
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        upsert: false,
      });

    if (error) {
      throw new AppError(500, `Thumbnail upload failed: ${error.message}`);
    }

    const { data: urlData } = supabaseAdmin.storage
      .from(env.STORAGE_BUCKET_THUMBNAILS)
      .getPublicUrl(fileName);

    return { url: urlData.publicUrl, key: fileName };
  },

  async deleteFile(bucket: string, key: string) {
    const { error } = await supabaseAdmin.storage.from(bucket).remove([key]);
    if (error) {
      console.error(`Failed to delete ${key} from ${bucket}:`, error.message);
    }
  },
};
