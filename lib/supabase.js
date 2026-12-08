import { createClient } from "@supabase/supabase-js";

// The URL and publishable key come from .env.local on your computer,
// and from Environment Variables on Vercel. Both are safe to show in the
// browser: Row Level Security in supabase/schema.sql protects the data.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// null until the env file is filled in, so the calculator still works.
export const supabase = url && key ? createClient(url, key) : null;
