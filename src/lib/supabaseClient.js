// Conexión de ASTRUM con Supabase
// URL de tu proyecto: https://xribyrtxpqcuvohlvyfc.supabase.co
// IMPORTANTE: Usá únicamente la clave 'anon public' (NUNCA 'service_role').

export const SUPABASE_CONFIG = {
  url: (typeof window !== "undefined" && window.ASTRUM_ENV?.SUPABASE_URL) || "https://xribyrtxpqcuvohlvyfc.supabase.co",
  anonKey: (typeof window !== "undefined" && window.ASTRUM_ENV?.SUPABASE_ANON_KEY) || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhyaWJ5cnR4cHFjdXZvaGx2eWZjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5MzYwMzYsImV4cCI6MjExMzUxMjAzNn0.W4jaRxbSLzqNmVP0zj8XbIFTsI3hxH6r47-PEF5EuEQ",
  mediaBucket: "astrum-media",
};

export function isSupabaseConfigured() {
  return Boolean(
    SUPABASE_CONFIG.url &&
    SUPABASE_CONFIG.anonKey &&
    !SUPABASE_CONFIG.anonKey.includes("PEGAR_AQUI")
  );
}

export async function createSupabaseClient() {
  if (!isSupabaseConfigured()) {
    return { client: null, reason: "missing_anon_key" };
  }
  const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
  const client = createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
  return { client, reason: "ok" };
}
