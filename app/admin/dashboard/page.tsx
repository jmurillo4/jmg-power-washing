import { createClient } from "@/lib/supabase/server";
import SignOutButton from "@/components/SignOutButton";

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: requests, error } = await supabase
    .from("quote_requests")
    .select("*")
    .order("created_at", { ascending: false });

  const total = requests?.length ?? 0;
  const newCount =
    requests?.filter((r) => r.status === "new").length ?? 0;

  return (
    <div className="min-h-screen bg-mist">
      <header className="bg-ink text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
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
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-sm bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-concrete">
              Total requests
            </p>
            <p className="font-display mt-1 text-3xl font-extrabold text-ink">
              {total}
            </p>
          </div>
          <div className="rounded-sm bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-concrete">
              New / unreviewed
            </p>
            <p className="font-display mt-1 text-3xl font-extrabold text-water">
              {newCount}
            </p>
          </div>
          <div className="rounded-sm bg-white p-5 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-concrete">
              Status
            </p>
            <p className="font-display mt-1 text-3xl font-extrabold text-cyan">
              Live
            </p>
          </div>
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

          {!error && total > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-mist/60 text-xs uppercase tracking-wide text-concrete">
                  <tr>
                    <th className="px-5 py-3">Name</th>
                    <th className="px-5 py-3">Contact</th>
                    <th className="px-5 py-3">Address</th>
                    <th className="px-5 py-3">Service</th>
                    <th className="px-5 py-3">Notes</th>
                    <th className="px-5 py-3">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mist">
                  {requests!.map((r) => (
                    <tr key={r.id}>
                      <td className="px-5 py-3 font-medium text-ink">
                        {r.name}
                      </td>
                      <td className="px-5 py-3 text-concrete">
                        <div>{r.phone}</div>
                        {r.email && (
                          <div className="text-xs">{r.email}</div>
                        )}
                      </td>
                      <td className="px-5 py-3 text-concrete">{r.address}</td>
                      <td className="px-5 py-3 text-concrete">{r.service}</td>
                      <td className="px-5 py-3 max-w-xs truncate text-concrete">
                        {r.notes || "—"}
                      </td>
                      <td className="px-5 py-3 text-concrete">
                        {new Date(r.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
