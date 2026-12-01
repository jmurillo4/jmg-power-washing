import { z } from "zod";
import { normalizePhone } from "@/lib/phone";
import { SERVICE_OPTIONS } from "@/lib/site";

// Kept separate from lib/quote-requests.ts (which pulls in the Supabase
// client) so client components can import it for per-field validation.
// Every check carries a customer-facing message, so zod's default wording
// ("Too big: expected string to have <=100 characters") never reaches a form.

// Treats "" and whitespace-only strings as "not provided".
const optionalText = (max: number, tooLong: string) =>
  z
    .string({ error: "Please check this field." })
    .trim()
    .max(max, tooLong)
    .optional()
    .transform((v) => v || undefined);

export const quoteRequestSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Please shorten your name to 100 characters or less."),
  phone: z
    .string({ error: "Please enter your phone number." })
    .transform((v, ctx) => {
      const phone = normalizePhone(v);
      if (!phone) {
        ctx.addIssue({
          code: "custom",
          message: "Please enter a 10-digit phone number, like 540-555-1234.",
        });
        return z.NEVER;
      }
      return phone;
    }),
  email: optionalText(200, "Please shorten your email address.").pipe(
    z.email("Please enter a valid email address, or leave it blank.").optional()
  ),
  address: z
    .string({ error: "Please enter the property address." })
    .trim()
    .min(5, "Please enter the property address (street and town).")
    .max(300, "Please shorten the address to 300 characters or less."),
  service: z.enum(SERVICE_OPTIONS, {
    error: "Please choose a service from the list.",
  }),
  notes: optionalText(
    2000,
    "Please shorten your notes to 2,000 characters or less."
  ),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
export type QuoteField = keyof QuoteRequestInput;
export type FieldErrors = Partial<Record<QuoteField, string>>;

// The first message for each field that failed.
export function fieldErrorsFrom(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && field in quoteRequestSchema.shape) {
      out[field as QuoteField] ??= issue.message;
    }
  }
  return out;
}
