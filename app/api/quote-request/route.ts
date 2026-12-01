import { NextResponse } from "next/server";
import { submitQuoteRequest } from "@/lib/quote-requests";
import { getClientIp, quoteRequestLimiter } from "@/lib/rate-limit";
import { RATE_LIMITED_MESSAGE } from "@/lib/site";

export async function POST(request: Request) {
  const { allowed, retryAfterSeconds } = quoteRequestLimiter(
    getClientIp(request)
  );
  if (!allowed) {
    return NextResponse.json(
      { error: RATE_LIMITED_MESSAGE },
      { status: 429, headers: { "Retry-After": String(retryAfterSeconds) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: the "website" field is hidden from people, so only bots fill
  // it in. Pretend it worked so they don't retry.
  if ("website" in body && body.website) {
    return NextResponse.json({ success: true });
  }

  const result = await submitQuoteRequest(body);
  if (!result.ok) {
    return NextResponse.json(
      { error: result.error, fieldErrors: result.fieldErrors },
      { status: result.status }
    );
  }

  return NextResponse.json({ success: true });
}
