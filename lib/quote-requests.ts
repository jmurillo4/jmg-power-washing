import { createClient } from "@supabase/supabase-js";
import { quoteRequestSchema } from "@/lib/quote-schema";

export { quoteRequestSchema, type QuoteRequestInput } from "@/lib/quote-schema";

export type SubmitResult =
  | { ok: true }
  | { ok: false; status: 400 | 500; error: string };

// Validates and saves a quote request for /api/quote-request.
export async function submitQuoteRequest(input: unknown): Promise<SubmitResult> {
  const parsed = quoteRequestSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      error: parsed.error.issues[0]?.message ?? "Invalid request.",
    };
  }

  const { name, phone, email, address, service, notes } = parsed.data;

  // A session-less anon client: the RLS insert policy is granted to `anon`,
  // so this must not pick up a signed-in admin's cookies.
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } }
  );

  const { error } = await supabase.from("quote_requests").insert({
    name,
    phone,
    email: email ?? null,
    address,
    service,
    notes: notes ?? null,
    status: "new",
  });

  if (error) {
    console.error("Supabase insert error:", error);
    return {
      ok: false,
      status: 500,
      error: "Could not save your request. Please call us instead.",
    };
  }

  return { ok: true };
}
