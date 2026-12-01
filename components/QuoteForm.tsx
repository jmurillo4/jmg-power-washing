"use client";

import { useRef, useState, FormEvent, type ReactNode } from "react";
import { Send } from "lucide-react";
import {
  fieldErrorsFrom,
  quoteRequestSchema,
  type FieldErrors,
  type QuoteField,
} from "@/lib/quote-schema";
import {
  PHONE_DISPLAY,
  PHONE_HREF,
  RATE_LIMITED_MESSAGE,
  SERVICE_OPTIONS,
} from "@/lib/site";

type Status = "idle" | "submitting" | "success" | "error";

const GENERIC_ERROR = `Something went wrong. Please try again, or call us at ${PHONE_DISPLAY}.`;

const inputClass =
  "mt-1 w-full rounded-sm border bg-mist/40 px-3 py-2 text-ink outline-none focus:border-water focus:bg-white";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const sending = useRef(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;

    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());

    // Same schema (and phone normalization) the API uses, so most mistakes
    // are caught before a round trip.
    const parsed = quoteRequestSchema.safeParse(raw);
    if (!parsed.success) {
      const errors = fieldErrorsFrom(parsed.error);
      setFieldErrors(errors);
      setErrorMessage("");
      setStatus("idle");
      focusFirstError(form, errors);
      return;
    }

    sending.current = true;
    setStatus("submitting");
    setErrorMessage("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website: raw.website ?? "" }),
      });

      if (!res.ok) {
        if (res.status === 429) {
          setStatus("error");
          setErrorMessage(RATE_LIMITED_MESSAGE);
          return;
        }
        const body = await res.json().catch(() => ({}));
        if (body.fieldErrors && Object.keys(body.fieldErrors).length > 0) {
          setFieldErrors(body.fieldErrors);
          setStatus("idle");
          focusFirstError(form, body.fieldErrors);
          return;
        }
        setStatus("error");
        setErrorMessage(body.error || GENERIC_ERROR);
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage(GENERIC_ERROR);
    } finally {
      sending.current = false;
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

  const fieldProps = (name: QuoteField) => ({
    id: name,
    name,
    "aria-invalid": fieldErrors[name] ? true : undefined,
    "aria-describedby": fieldErrors[name] ? `${name}-error` : undefined,
    className: `${inputClass} ${fieldErrors[name] ? "border-signal" : "border-mist"}`,
  });

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative grid gap-5 rounded-sm border border-mist bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-8"
    >
      <Field name="name" label="Full name" error={fieldErrors.name} wide>
        <input {...fieldProps("name")} required autoComplete="name" />
      </Field>

      <Field name="phone" label="Phone" error={fieldErrors.phone}>
        <input
          {...fieldProps("phone")}
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          placeholder="540-555-1234"
        />
      </Field>

      <Field name="email" label="Email (optional)" error={fieldErrors.email}>
        <input {...fieldProps("email")} type="email" autoComplete="email" />
      </Field>

      <Field
        name="address"
        label="Property address"
        error={fieldErrors.address}
        wide
      >
        <input
          {...fieldProps("address")}
          required
          autoComplete="street-address"
        />
      </Field>

      <Field
        name="service"
        label="Service needed"
        error={fieldErrors.service}
        wide
      >
        <select {...fieldProps("service")} required defaultValue="">
          <option value="" disabled>
            Choose a service...
          </option>
          {SERVICE_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </Field>

      <Field
        name="notes"
        label="Anything else we should know?"
        error={fieldErrors.notes}
        wide
      >
        <textarea
          {...fieldProps("notes")}
          rows={3}
          maxLength={2000}
          placeholder="Approximate size, specific problem areas, best time to reach you..."
        />
      </Field>

      {/* Honeypot: hidden from people, so only bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p role="alert" className="sm:col-span-2 text-sm font-medium text-signal">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        aria-busy={status === "submitting"}
        className="spray-gradient sm:col-span-2 flex min-h-12 items-center justify-center gap-2 rounded-sm px-6 py-3 font-semibold text-white hover:opacity-90 transition-opacity disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {status === "submitting" ? "Sending..." : "Request My Free Estimate"}
      </button>
    </form>
  );
}

function Field({
  name,
  label,
  error,
  wide,
  children,
}: {
  name: QuoteField;
  label: string;
  error?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={name} className="text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1 text-sm text-signal">
          {error}
        </p>
      )}
    </div>
  );
}

function focusFirstError(form: HTMLFormElement, errors: FieldErrors) {
  const first = Object.keys(errors)[0];
  if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
}
