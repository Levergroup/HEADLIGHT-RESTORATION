import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactRequestSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  message: z.string().optional(),
  vehicle: z.string().optional(),
  cityOrZip: z.string().optional(),
  preferredDate: z.string().optional(),
  source: z.string().optional(),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = contactRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid form data", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // TODO: Wire this up to a real email/CRM/SMS integration (e.g. Resend, SendGrid, Twilio).
  // For now we log the structured lead so it's visible in server logs / hosting provider dashboard.
  console.log("New lead received:", parsed.data);

  return NextResponse.json({ ok: true });
}
