"use client";

import { useState, FormEvent } from "react";
import { Send } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF, SERVICE_OPTIONS } from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="spray-gradient rounded-sm p-8 text-center text-white">
        <h3 className="font-display text-2xl font-bold">Request received.</h3>
        <p className="mt-2 text-white/90">
          We&apos;ll follow up with your free estimate shortly. Need it
          faster? Call{" "}
          <a href={PHONE_HREF} className="font-semibold underline">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative grid gap-5 rounded-sm border border-mist bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8"
    >
      <div className="sm:col-span-2">
        <label htmlFor="name" className="text-sm font-semibold text-ink">
          Full name
        </label>
        <input
          id="name"
          name="name"
          required
          className="mt-1 w-full rounded-sm border border-mist bg-mist/40 px-3 py-2 text-ink outline-none focus:border-water focus:bg-white"
        />
      </div>

      <div>
        <label htmlFor="phone" className="text-sm font-semibold text-ink">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          className="mt-1 w-full rounded-sm border border-mist bg-mist/40 px-3 py-2 text-ink outline-none focus:border-water focus:bg-white"
        />
      </div>

      <div>
        <label htmlFor="email" className="text-sm font-semibold text-ink">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="mt-1 w-full rounded-sm border border-mist bg-mist/40 px-3 py-2 text-ink outline-none focus:border-water focus:bg-white"
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="address" className="text-sm font-semibold text-ink">
          Property address
        </label>
        <input
          id="address"
          name="address"
          required
          className="mt-1 w-full rounded-sm border border-mist bg-mist/40 px-3 py-2 text-ink outline-none focus:border-water focus:bg-white"
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="service" className="text-sm font-semibold text-ink">
          Service needed
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className="mt-1 w-full rounded-sm border border-mist bg-mist/40 px-3 py-2 text-ink outline-none focus:border-water focus:bg-white"
        >
          <option value="" disabled>
            Choose a service...
          </option>
          {SERVICE_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="notes" className="text-sm font-semibold text-ink">
          Anything else we should know?
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Approximate size, specific problem areas, best time to reach you..."
          className="mt-1 w-full rounded-sm border border-mist bg-mist/40 px-3 py-2 text-ink outline-none focus:border-water focus:bg-white"
        />
      </div>

      {/* Honeypot: hidden from people, so only bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p className="sm:col-span-2 text-sm font-medium text-signal">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="spray-gradient sm:col-span-2 flex items-center justify-center gap-2 rounded-sm px-6 py-3 font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {status === "submitting" ? "Sending..." : "Request My Free Estimate"}
      </button>
    </form>
  );
}
