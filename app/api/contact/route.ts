import { NextRequest, NextResponse } from "next/server";

// Lightweight in-memory rate limit (per server instance)
const recentHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const list = (recentHits.get(ip) || []).filter((t) => now - t < windowMs);
  if (list.length >= 6) return true;
  list.push(now);
  recentHits.set(ip, list);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = (await req.json()) as {
      name?: string;
      email?: string;
      service?: string;
      budget?: string;
      preferredSlot?: string;
      message?: string;
      website?: string;
    };

    // Honeypot anti-spam trap (SafeX pattern)
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you! Your message has been received.",
      });
    }

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const message = String(body.message || "").trim();

    if (!name || name.length > 100) {
      return NextResponse.json({ ok: false, error: "Please enter a valid name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (!message || message.length < 10 || message.length > 1000) {
      return NextResponse.json(
        { ok: false, error: "Please share at least a short description (10–1000 characters)." },
        { status: 400 }
      );
    }

    // Optional Resend API email dispatch if RESEND_API_KEY is configured in .env.local
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "mrqasimhaleem@gmail.com";

    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Inquiry <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${body.service || "Project Inquiry"} from ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Project Type: ${body.service || "N/A"}`,
            `Budget: ${body.budget || "N/A"}`,
            `Preferred Slot: ${body.preferredSlot || "None"}`,
            "",
            message,
          ].join("\n"),
        }),
      });
    } else {
      console.info("[Portfolio Contact Submission]", {
        name,
        email,
        service: body.service,
        budget: body.budget,
        preferredSlot: body.preferredSlot,
        message,
      });
    }

    return NextResponse.json({
      ok: true,
      message: `Thanks ${name}! Your inquiry${
        body.preferredSlot ? ` (${body.preferredSlot})` : ""
      } has been logged. Muhammad Qasim will reply within one working day.`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
