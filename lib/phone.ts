// US phone helpers shared by the chat widget, the estimate form, the API
// and the new-lead email, so every entry point accepts and stores the same
// thing.

// Accepts "540-555-1234", "(540) 555 1234", "540.555.1234", "+1 540 555 1234",
// "15405551234", etc. Returns "(540) 555-1234", or null if it isn't a
// 10-digit US number.
export function normalizePhone(raw: string): string | null {
  const trimmed = raw.trim();
  // Only digits and common separators; rejects letters and extensions.
  if (!/^\+?[0-9().\-\s]+$/.test(trimmed)) return null;

  let digits = trimmed.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  if (digits.length !== 10) return null;
  // NANP: area code and exchange can't start with 0 or 1.
  if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(digits)) return null;

  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

// "tel:+15405551234" for a normalized (or loosely formatted) US number.
export function telHref(phone: string): string {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 10) digits = `1${digits}`;
  return `tel:+${digits}`;
}
