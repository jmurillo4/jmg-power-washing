import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  newLeadHtml,
  newLeadSubject,
  type QuoteRequestRow,
} from "@/lib/new-lead-email";

// Called by a Supabase Database Webhook on INSERT into public.quote_requests.
// Setup steps are in the README ("New-lead email notifications").

const SECRET_HEADER = "x-webhook-secret";
const FROM = "JMG Leads <onboarding@resend.dev>";

function hasValidSecret(request: Request): boolean {
  const expected = process.env.SUPABASE_WEBHOOK_SECRET;
  if (!expected) {
    console.error("new-lead webhook: SUPABASE_WEBHOOK_SECRET is not set");
    return false;
  }
  const given = request.headers.get(SECRET_HEADER);
  if (!given) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function isQuoteRow(value: unknown): value is QuoteRequestRow {
  if (typeof value !== "object" || value === null) return false;
  const r = value as Record<string, unknown>;
  return ["id", "created_at", "name", "phone", "address", "service"].every(
    (key) => typeof r[key] === "string"
  );
}

export async function POST(request: Request) {
  if (!hasValidSecret(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const payload = body as { type?: unknown; table?: unknown; record?: unknown };
  if (payload?.type !== "INSERT" || payload.table !== "quote_requests") {
    // Not an event we handle; acknowledge so Supabase doesn't retry.
    return NextResponse.json({ ignored: true });
  }
  if (!isQuoteRow(payload.record)) {
    return NextResponse.json({ error: "Invalid record" }, { status: 400 });
  }
  const row = payload.record;

  // From here on, always return 200: a failed email is logged, not retried.
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL;
  if (!apiKey || !to) {
    console.error(
      "new-lead webhook: RESEND_API_KEY or NOTIFY_EMAIL is not set; no email sent for",
      row.id
    );
    return NextResponse.json({ emailed: false });
  }

  const dashboardUrl = new URL("/admin/dashboard", request.url).toString();
  // No customer email (null, or a blank row edited by hand): leave Reply-To
  // off entirely rather than send an empty or invalid address to Resend.
  const replyTo =
    typeof row.email === "string" && row.email.trim() ? row.email.trim() : null;

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: FROM,
      to,
      ...(replyTo ? { replyTo } : {}),
      subject: newLeadSubject(row),
      html: newLeadHtml(row, dashboardUrl),
    });
    if (error) {
      console.error("new-lead webhook: Resend error for", row.id, error);
      return NextResponse.json({ emailed: false });
    }
  } catch (err) {
    console.error("new-lead webhook: failed to send email for", row.id, err);
    return NextResponse.json({ emailed: false });
  }

  return NextResponse.json({ emailed: true });
}
