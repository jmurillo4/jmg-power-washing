import { z } from "zod";
import { SERVICE_OPTIONS } from "@/lib/site";

// Kept separate from lib/quote-requests.ts (which pulls in the Supabase
// client) so client components can import it for per-field validation.

// Treats "" and whitespace-only strings as "not provided".
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => v || undefined);

export const quoteRequestSchema = z.object({
  name: z.string().trim().min(1, "Name is required.").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(30)
    .regex(/^[0-9+().\-\s]+$/, "Enter a valid phone number."),
  email: optionalText(200).pipe(
    z.email("Enter a valid email address.").optional()
  ),
  address: z.string().trim().min(5, "Enter the property address.").max(300),
  service: z.enum(SERVICE_OPTIONS, { error: "Choose a service from the list." }),
  notes: optionalText(2000),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
