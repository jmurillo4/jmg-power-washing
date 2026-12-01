import { telHref } from "@/lib/phone";
import { BUSINESS_NAME } from "@/lib/site";

// A row from public.quote_requests, as Supabase's Database Webhook sends it
// in `record`.
export type QuoteRequestRow = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email: string | null;
  address: string;
  service: string;
  notes: string | null;
  status: string;
};

const TIMING_PREFIX = "Preferred timing: ";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// The chat widget stores its timing answer as the first line of `notes`
// ("Preferred timing: Next week"). Split it back out so it gets its own row.
function splitTiming(notes: string | null): {
  timing: string | null;
  notes: string | null;
} {
  if (!notes) return { timing: null, notes: null };
  const [first, ...rest] = notes.split("\n");
  if (!first.startsWith(TIMING_PREFIX)) return { timing: null, notes };
  return {
    timing: first.slice(TIMING_PREFIX.length).trim() || null,
    notes: rest.join("\n").trim() || null,
  };
}

// e.g. "Monday, November 30, 2026 at 9:15 PM EST". Always Eastern time,
// whatever zone the server runs in (UTC on Vercel).
export function formatSubmitted(createdAt: string): string {
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return createdAt;
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
}

export function newLeadSubject(row: QuoteRequestRow): string {
  return `New estimate request: ${row.name} – ${row.service}`;
}

export function newLeadHtml(row: QuoteRequestRow, dashboardUrl: string): string {
  const { timing, notes } = splitTiming(row.notes);
  const none = `<span style="color:#94a3b8;">—</span>`;
  const link = (href: string, text: string) =>
    `<a href="${escapeHtml(href)}" style="color:#0369a1;">${escapeHtml(text)}</a>`;

  const rows: [string, string][] = [
    ["Name", escapeHtml(row.name)],
    ["Phone", link(telHref(row.phone), row.phone)],
    ["Email", row.email?.trim() ? link(`mailto:${row.email.trim()}`, row.email.trim()) : none],
    ["Address", escapeHtml(row.address)],
    ["Service", escapeHtml(row.service)],
    ["Preferred timing", timing ? escapeHtml(timing) : none],
    [
      "Notes",
      notes ? escapeHtml(notes).replace(/\n/g, "<br>") : none,
    ],
    ["Submitted", escapeHtml(formatSubmitted(row.created_at))],
  ];

  const tableRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:8px 12px 8px 0;color:#64748b;font-size:14px;vertical-align:top;white-space:nowrap;">${label}</td>
          <td style="padding:8px 0;color:#0f172a;font-size:15px;vertical-align:top;">${value}</td>
        </tr>`
    )
    .join("");

  return `<!doctype html>
<html>
  <body style="margin:0;padding:24px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:8px;padding:24px;">
      <h1 style="margin:0 0 4px;font-size:20px;color:#0f172a;">New estimate request</h1>
      <p style="margin:0 0 16px;font-size:14px;color:#64748b;">${escapeHtml(BUSINESS_NAME)}</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;">${tableRows}
      </table>
      <p style="margin:24px 0 0;">
        <a href="${escapeHtml(dashboardUrl)}" style="display:inline-block;background:#0369a1;color:#ffffff;text-decoration:none;padding:10px 16px;border-radius:6px;font-size:14px;font-weight:600;">Open the dashboard</a>
      </p>
    </div>
  </body>
</html>`;
}
