import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function setupStorage() {
  console.log("Setting up Supabase storage buckets...\n");

  const buckets = [
    { name: "videos", public: true },
    { name: "thumbnails", public: true },
  ];

  for (const bucket of buckets) {
    const { data: existing } = await supabase.storage.getBucket(bucket.name);

    if (existing) {
      console.log(`  Bucket "${bucket.name}" already exists.`);
      continue;
    }

    const { error } = await supabase.storage.createBucket(bucket.name, {
      public: bucket.public,
      fileSizeLimit: bucket.name === "videos" ? 52428800 : 5242880,
      allowedMimeTypes:
        bucket.name === "videos"
          ? ["video/mp4", "video/webm", "video/quicktime"]
          : ["image/jpeg", "image/png", "image/webp"],
    });

    if (error) {
      console.error(`  Failed to create "${bucket.name}":`, error.message);
    } else {
      console.log(`  Created bucket "${bucket.name}" (public: ${bucket.public})`);
    }
  }

  console.log("\nStorage setup complete.");
}

setupStorage().catch(console.error);
