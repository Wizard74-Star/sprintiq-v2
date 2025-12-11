import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

// Validate Supabase configuration
if (!supabaseUrl || supabaseUrl === "your_supabase_project_url") {
  throw new Error(
    "SUPABASE_URL environment variable is not set or is using placeholder value.\n" +
      "Please update your .env file with your actual Supabase project URL.\n" +
      "Get it from: https://app.supabase.com/project/_/settings/api"
  );
}

if (!supabaseAnonKey || supabaseAnonKey === "your_supabase_anon_key") {
  throw new Error(
    "SUPABASE_ANON_KEY environment variable is not set or is using placeholder value.\n" +
      "Please update your .env file with your actual Supabase anon key.\n" +
      "Get it from: https://app.supabase.com/project/_/settings/api"
  );
}

// Validate URL format
try {
  new URL(supabaseUrl);
} catch {
  throw new Error(
    `Invalid SUPABASE_URL format: "${supabaseUrl}"\n` +
      "It should be a valid HTTP/HTTPS URL like: https://your-project-id.supabase.co"
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
