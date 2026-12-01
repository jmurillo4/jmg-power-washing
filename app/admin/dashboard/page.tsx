import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { telHref } from "@/lib/phone";
import SignOutButton from "@/components/SignOutButton";
import StatusSelect from "@/components/StatusSelect";

const PAGE_SIZE = 25;

const receivedFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

type QuoteRequest = {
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

export default async function DashboardPage({
  searchParams,
}: PageProps<"/admin/dashboard">) {
  const supabase = await createClient();

  // Checked here as well as in proxy.ts: the proxy is only an optimistic
  // gate, and this page must never render without a verified user.
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin");

  const pageParam = (await searchParams).page;
  const requested = Number(Array.isArray(pageParam) ? pageParam[0] : pageParam);
  const page = Number.isInteger(requested) && requested > 0 ? requested : 1;
  const from = (page - 1) * PAGE_SIZE;

  const [list, newOnly] = await Promise.all([
    supabase
      .from("quote_requests")
      .select("*", { count: "exact" })
      // Newest first; id breaks ties so rows don't shuffle between pages.
      .order("created_at", { ascending: false })
      .order("id", { ascending: false })
      .range(from, from + PAGE_SIZE - 1),
    supabase
      .from("quote_requests")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
  ]);

  const error = list.error ?? newOnly.error;
  const requests = (list.data ?? []) as QuoteRequest[];
  const total = list.count ?? 0;
  const newCount = newOnly.count ?? 0;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));

  // Past the last page (e.g. an old bookmark): go to the last real one.
  if (!error && total > 0 && page > pageCount) {
    redirect(`/admin/dashboard?page=${pageCount}`);
  }

  return (
    <div className="min-h-screen bg-mist">
      <header className="bg-ink text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <div>
            <p className="font-display text-lg font-extrabold">
              JMG <span className="spray-gradient-text">Business Center</span>
            </p>
            <p className="text-xs text-white/60">Estimate request inbox</p>
          </div>
          <SignOutButton />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid gap-4 sm:grid-cols-2">
          <Stat label="Total requests" value={total} className="text-ink" />
          <Stat label="New / unreviewed" value={newCount} className="text-water" />
        </div>

        <div className="mt-8 overflow-hidden rounded-sm bg-white shadow-sm">
          <div className="border-b border-mist px-5 py-4">
            <h2 className="font-display text-lg font-bold text-ink">
              Recent requests
            </h2>
          </div>

          {error && (
            <p className="p-5 text-sm text-signal">
              Could not load requests: {error.message}
            </p>
          )}

          {!error && total === 0 && (
            <p className="p-5 text-sm text-concrete">
              No estimate requests yet. New submissions from the website will
              show up here.
            </p>
          )}

          {!error && requests.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-mist/60 text-xs uppercase tracking-wide text-concrete">
                  <tr>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Contact</th>
                    <th className="px-5 py-3">Address</th>
                    <th className="px-5 py-3">Service</th>
                    <th className="px-5 py-3">Notes</th>
                    <th className="px-5 py-3">Received (ET)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mist">
                  {requests.map((r) => (
                    <tr key={r.id} className="align-top">
                      <td className="px-5 py-3">
                        <StatusSelect
                          key={r.status}
                          id={r.id}
                          status={r.status}
                          name={r.name}
                        />
                      </td>
                      <td className="px-5 py-3 font-medium text-ink">
                        {r.name}
                      </td>
                      <td className="px-5 py-3 text-concrete">
                        <a href={telHref(r.phone)} className="whitespace-nowrap hover:text-water">
                          {r.phone}
                        </a>
                        {r.email && (
                          <a href={`mailto:${r.email}`} className="block text-xs hover:text-water">
                            {r.email}
                          </a>
                        )}
                      </td>
                      <td className="min-w-48 px-5 py-3 text-concrete">{r.address}</td>
                      <td className="px-5 py-3 text-concrete">{r.service}</td>
                      <td
                        className="max-w-xs truncate px-5 py-3 text-concrete"
                        title={r.notes ?? undefined}
                      >
                        {r.notes || "—"}
                      </td>
                      <td className="whitespace-nowrap px-5 py-3 text-concrete">
                        {receivedFormat.format(new Date(r.created_at))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!error && pageCount > 1 && (
            <nav
              aria-label="Pagination"
              className="flex items-center justify-between gap-4 border-t border-mist px-5 py-3 text-sm"
            >
              <p className="text-concrete">
                {from + 1}–{from + requests.length} of {total}
              </p>
              <div className="flex gap-2">
                <PageLink page={page - 1} disabled={page <= 1}>
                  Previous
                </PageLink>
                <PageLink page={page + 1} disabled={page >= pageCount}>
                  Next
                </PageLink>
              </div>
            </nav>
          )}
        </div>
      </main>
    </div>
  );
}

function Stat({
  label,
  value,
  className,
}: {
  label: string;
  value: number;
  className: string;
}) {
  return (
    <div className="rounded-sm bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-concrete">
        {label}
      </p>
      <p className={`font-display mt-1 text-3xl font-extrabold ${className}`}>
        {value}
      </p>
    </div>
  );
}

function PageLink({
  page,
  disabled,
  children,
}: {
  page: number;
  disabled: boolean;
  children: string;
}) {
  const className =
    "flex min-h-11 items-center rounded-sm border border-mist px-3 font-semibold";
  if (disabled) {
    return (
      <span aria-disabled="true" className={`${className} text-concrete/50`}>
        {children}
      </span>
    );
  }
  return (
    <Link
      href={`/admin/dashboard?page=${page}`}
      className={`${className} text-water hover:bg-mist`}
    >
      {children}
    </Link>
  );
}
