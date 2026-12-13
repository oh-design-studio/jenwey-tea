import { NextResponse, connection } from "next/server";
import { isSupabaseAdminConfigured, isSupabaseConfigured } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  await connection();

  const supabaseConfigured = isSupabaseConfigured();
  const supabaseAdminConfigured = isSupabaseAdminConfigured();

  let dbConnected = false;
  let dbError: string | null = null;

  if (supabaseAdminConfigured) {
    try {
      const admin = createSupabaseAdminClient();
      if (admin) {
        const { error } = await admin.from("products").select("id").limit(1);
        if (error) {
          dbError = error.message;
        } else {
          dbConnected = true;
        }
      }
    } catch (err) {
      dbError = err instanceof Error ? err.message : "Unknown Supabase error";
    }
  }

  return NextResponse.json({
    ok: true,
    services: {
      supabase: {
        configured: supabaseConfigured,
        adminConfigured: supabaseAdminConfigured,
        dbConnected,
        error: dbError,
      },
    },
    timestamp: new Date().toISOString(),
  });
}
