"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setError(
          error.code === "email_not_confirmed"
            ? "This account's email isn't confirmed yet. Check your inbox."
            : error.code === "invalid_credentials" || error.status === 400
            ? "Wrong email or password. Please try again."
            : error.status === 429
              ? "Too many sign-in attempts. Please wait a minute and try again."
              : "Couldn't sign in right now. Please try again."
        );
        setLoading(false);
        return;
      }
    } catch {
      // Network failure: without this the button stayed on "Signing in..."
      setError("Couldn't reach the server. Check your connection and try again.");
      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink px-5">
      <div className="w-full max-w-sm rounded-sm bg-white p-8 shadow-2xl">
        <div className="spray-gradient mx-auto flex h-12 w-12 items-center justify-center rounded-full">
          <Lock className="h-5 w-5 text-white" />
        </div>
        <h1 className="font-display mt-4 text-center text-2xl font-extrabold text-ink">
          JMG Business Center
        </h1>
        <p className="mt-1 text-center text-sm text-concrete">
          Sign in to review estimate requests.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="text-sm font-semibold text-ink">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-sm border border-mist bg-mist/40 px-3 py-2 text-ink outline-none focus:border-water focus:bg-white"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="text-sm font-semibold text-ink"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-sm border border-mist bg-mist/40 px-3 py-2 text-ink outline-none focus:border-water focus:bg-white"
            />
          </div>

          {error && (
            <p className="text-sm font-medium text-signal">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="spray-gradient w-full rounded-sm px-4 py-2.5 font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
