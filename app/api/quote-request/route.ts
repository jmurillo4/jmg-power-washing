import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const body = await request.json();
  const { name, phone, email, address, service, notes } = body;

  if (!name || !phone || !address || !service) {
    return NextResponse.json(
      { error: "Missing required fields." },
      { status: 400 }
    );
  }

  const supabase = await createClient();

  const { error } = await supabase.from("quote_requests").insert({
    name,
    phone,
    email: email || null,
    address,
    service,
    notes: notes || null,
    status: "new",
  });

  if (error) {
    console.error("Supabase insert error:", error);
    return NextResponse.json(
      { error: "Could not save your request. Please call us instead." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}
