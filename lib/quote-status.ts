// Workflow states for public.quote_requests.status. New rows default to "new".
export const REQUEST_STATUSES = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "scheduled", label: "Scheduled" },
  { value: "done", label: "Done" },
] as const;

export type RequestStatus = (typeof REQUEST_STATUSES)[number]["value"];

export function isRequestStatus(value: unknown): value is RequestStatus {
  return REQUEST_STATUSES.some((s) => s.value === value);
}
