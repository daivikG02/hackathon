import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    "";
  return (
    url.startsWith("https://") &&
    !url.includes("your-project") &&
    key.length > 20 &&
    !key.includes("your-anon-key") &&
    !key.includes("your-service-role-key")
  );
}

export function createServerClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;

  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function getServerSupabase(): Promise<SupabaseClient | null> {
  try {
    return createServerClient();
  } catch {
    return null;
  }
}
