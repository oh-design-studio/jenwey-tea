import { z } from "zod";

const isPlaceholderValue = (val?: string | null): boolean => {
  if (!val) return true;
  const trimmed = val.trim().toLowerCase();
  return (
    trimmed === "" ||
    trimmed.includes("placeholder") ||
    trimmed.includes("your-project-ref") ||
    trimmed.includes("your-supabase")
  );
};

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_SUPABASE_URL: z.string().default(""),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().default(""),
});

const serverEnvSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().default(""),
});

export function getPublicEnv() {
  return publicEnvSchema.parse({
    NEXT_PUBLIC_SITE_URL:
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    NEXT_PUBLIC_SUPABASE_ANON_KEY:
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
  });
}

export function getServerEnv() {
  return serverEnvSchema.parse({
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  });
}

export function isSupabaseConfigured(): boolean {
  const pub = getPublicEnv();
  return (
    !isPlaceholderValue(pub.NEXT_PUBLIC_SUPABASE_URL) &&
    !isPlaceholderValue(pub.NEXT_PUBLIC_SUPABASE_ANON_KEY) &&
    pub.NEXT_PUBLIC_SUPABASE_URL.startsWith("http")
  );
}

export function isSupabaseAdminConfigured(): boolean {
  const srv = getServerEnv();
  return (
    isSupabaseConfigured() &&
    !isPlaceholderValue(srv.SUPABASE_SERVICE_ROLE_KEY)
  );
}
