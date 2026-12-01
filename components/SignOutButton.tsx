"use client";

import { useFormStatus } from "react-dom";
import { LogOut } from "lucide-react";
import { signOut } from "@/app/admin/actions";

// A form posting to a Server Action: signs out on the server (clearing the
// auth cookies) and redirects, and works even before hydration.
export default function SignOutButton() {
  return (
    <form action={signOut}>
      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex min-h-11 items-center gap-2 rounded-sm border border-white/20 px-3 py-1.5 text-sm hover:bg-white/10 transition-colors disabled:opacity-60"
    >
      <LogOut className="h-4 w-4" />
      {pending ? "Signing out..." : "Sign Out"}
    </button>
  );
}
