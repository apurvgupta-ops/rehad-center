import { createClient } from "@supabase/supabase-js";
import * as dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function createAdmin() {
  const email = "admin@rehab.com";
  const password = "Admin@123";

  console.log(`Creating admin user: ${email}`);

  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

  if (error) {
    if (error.message.includes("already been registered")) {
      console.log("Admin user already exists. Skipping.");
      return;
    }
    console.error("Failed to create admin:", error.message);
    return;
  }

  console.log("Admin user created successfully!");
  console.log(`  Email: ${email}`);
  console.log(`  Password: ${password}`);
  console.log(`  User ID: ${data.user.id}`);
}

createAdmin().catch(console.error);
