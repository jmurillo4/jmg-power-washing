"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isRequestStatus } from "@/lib/quote-status";
import { createClient } from "@/lib/supabase/server";

// Server Functions are reachable by direct POST, so each one checks the
// session itself instead of trusting that the page was protected.

export async function signOut() {
  const supabase = await createClient();
  // Clears the auth cookies server-side, so the next request is signed out
  // even if the browser client never ran.
  await supabase.auth.signOut();
  revalidatePath("/admin", "layout");
  redirect("/admin");
}

export async function updateRequestStatus(
  id: string,
  status: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (typeof id !== "string" || !id || !isRequestStatus(status)) {
    return { ok: false, error: "Invalid status." };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Your session expired. Please sign in again." };

  // `.select()` so a write that RLS silently blocks (0 rows) is reported.
  const { data, error } = await supabase
    .from("quote_requests")
    .update({ status })
    .eq("id", id)
    .select("id");

  if (error || !data?.length) {
    console.error("updateRequestStatus failed for", id, error);
    return { ok: false, error: "Couldn't save. Please try again." };
  }

  revalidatePath("/admin/dashboard");
  return { ok: true };
}
