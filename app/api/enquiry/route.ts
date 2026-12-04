import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry-schema";

/**
 * Receives the contact form.
 * If ENQUIRY_WEBHOOK_URL is set (e.g. a Formspree endpoint — see SETUP.md) the enquiry is
 * forwarded there, which emails it to you. Otherwise it is only logged to the server console.
 */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { website, ...enquiry } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // bot: silently accept

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    console.info("[enquiry] ENQUIRY_WEBHOOK_URL not set — enquiry received:", enquiry);
    return NextResponse.json({ ok: true });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...enquiry, _subject: `New enquiry from ${enquiry.name} (${enquiry.company})` }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[enquiry] forwarding failed:", err);
    return NextResponse.json(
      { ok: false, error: "We could not send your enquiry right now. Please email or WhatsApp us instead." },
      { status: 502 }
    );
  }
}
