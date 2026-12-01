"use client";

import { useState, useTransition } from "react";
import { updateRequestStatus } from "@/app/admin/actions";
import { REQUEST_STATUSES } from "@/lib/quote-status";

const STYLES: Record<string, string> = {
  new: "border-water/40 bg-water/10 text-water",
  contacted: "border-amber-300 bg-amber-50 text-amber-800",
  scheduled: "border-cyan/50 bg-cyan/10 text-ink",
  done: "border-mist bg-mist text-concrete",
};

export default function StatusSelect({
  id,
  status,
  name,
}: {
  id: string;
  status: string;
  name: string;
}) {
  // Shown immediately; rolled back if the save fails.
  const [value, setValue] = useState(status);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function onChange(next: string) {
    const previous = value;
    setValue(next);
    setError("");
    startTransition(async () => {
      const result = await updateRequestStatus(id, next);
      if (!result.ok) {
        setValue(previous);
        setError(result.error);
      }
    });
  }

  return (
    <div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={pending}
        aria-label={`Status for ${name}`}
        className={`min-h-11 rounded-sm border px-2 py-1 text-sm font-semibold outline-none focus:ring-2 focus:ring-water/40 disabled:opacity-60 ${
          STYLES[value] ?? STYLES.done
        }`}
      >
        {/* Keep an unexpected legacy value visible instead of silently
            showing it as "New". */}
        {!REQUEST_STATUSES.some((s) => s.value === value) && (
          <option value={value}>{value}</option>
        )}
        {REQUEST_STATUSES.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
      {error && (
        <p role="alert" className="mt-1 text-xs text-signal">
          {error}
        </p>
      )}
    </div>
  );
}
