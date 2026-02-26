import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(__dirname, "../../../../.env") });

import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  API_PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().min(1),
  SUPABASE_URL: z.string().url(),
  SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  JWT_SECRET: z.string().min(1),
  STORAGE_BUCKET_VIDEOS: z.string().default("videos"),
  STORAGE_BUCKET_THUMBNAILS: z.string().default("thumbnails"),
  SESSION_TIMEOUT_MINUTES: z.coerce.number().default(30),
});

export const env = envSchema.parse(process.env);
