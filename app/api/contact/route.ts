import { NextResponse } from "next/server";

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates the contact form, then forwards it to the Python (FastAPI) service.
 * Set PYTHON_API_URL (and optionally PYTHON_API_KEY) in .env.local.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (clean(body.website, 100)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const subject = clean(body.subject, 150);
  const message = clean(body.message, 4000);

  if (!name || !subject) {
    return NextResponse.json({ error: "Please fill in your name and a subject." }, { status: 400 });
  }
  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json({ error: "Your message is too short (10 characters minimum)." }, { status: 400 });
  }

  const api = process.env.PYTHON_API_URL;
  if (!api) {
    return NextResponse.json(
      { error: "The message service isn't connected yet." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(`${api.replace(/\/$/, "")}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.PYTHON_API_KEY ? { "X-API-Key": process.env.PYTHON_API_KEY } : {}),
      },
      body: JSON.stringify({ name, email, subject, message }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return NextResponse.json({ error: "The message service rejected your message." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Couldn't reach the message service." }, { status: 502 });
  }
}
