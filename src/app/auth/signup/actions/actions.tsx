// src/app/auth/signup/actions/actions.tsx

"use server";

import { createClient } from "../../../../../utils/supabase/server";
import { revalidatePath } from "next/cache";

export async function signupAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email) return { error: "Email is required" };
  if (!password) return { error: "Password is required" };

  const supabase = await createClient();

  // default password (hidden from UI)

  const { error } = await supabase.auth.signUp({
    email,
    password: password,
  });

  if (error) return { error: error.message };

  revalidatePath("/");

  return { success: "Check your email to confirm your account" };
}
