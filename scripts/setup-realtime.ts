import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function enableRealtime() {
  console.log("Enabling Realtime for tv_sessions table...\n");

  const { error } = await supabase.rpc("", {}).catch(() => ({ error: null }));

  // Enable realtime via SQL
  const { error: sqlError } = await supabase.from("tv_sessions").select("id").limit(1);

  if (sqlError) {
    console.error("Could not access tv_sessions:", sqlError.message);
  } else {
    console.log("tv_sessions table is accessible.");
  }

  console.log("\nIMPORTANT: To enable Realtime, go to your Supabase dashboard:");
  console.log("  1. Open Database -> Tables");
  console.log("  2. Click on 'tv_sessions' table");
  console.log("  3. Enable Realtime toggle at the top");
  console.log("\nOr go to Database -> Replication and enable tv_sessions.");
}

enableRealtime().catch(console.error);
