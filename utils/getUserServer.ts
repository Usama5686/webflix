// src/utils/auth/getUserServer.ts
"use server";

import { createClient } from "./supabase/server";

export async function getUserServer() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  return { user, error };
}
