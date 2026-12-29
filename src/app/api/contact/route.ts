import { NextResponse } from "next/server";

import {
  validateContactPayload,
  type ContactPayload,
} from "@/lib/contact-validation";

const DEFAULT_RECIPIENT = "work.ebenezerrao@gmail.com";
const DEFAULT_FROM = "Portfolio 2.0 <onboarding@resend.dev>";

/* ---- Simple in-memory per-IP rate limiter (5 requests / 10 minutes) ----- */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string, now: number): boolean {
  const existing = rateBuckets.get(ip) ?? [];
  const recent = existing.filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "local";
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = (await request.json()) as Partial<ContactPayload>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const { valid, data, errors } = validateContactPayload(body);

  // Silent success for bot honeypot traps without sending email
  if (data.honeypotTriggered) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (!valid) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please fix the highlighted fields and try again.",
        fieldErrors: errors,
      },
      { status: 400 },
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip, Date.now())) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many messages sent recently. Please wait a few minutes or use Compose a Detailed Email.",
      },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_PROVIDER_UNCONFIGURED",
        error:
          "Direct email delivery is not configured on this server yet (missing RESEND_API_KEY). Please use Compose a Detailed Email or Copy email instead.",
      },
      { status: 503 },
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;

  const textBody = [
    `New message from Portfolio 2.0`,
    ``,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Subject: ${data.subject}`,
    ``,
    `Message:`,
    data.message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; color: #1b1a18; max-width: 600px;">
      <p style="font-family: monospace; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #e4572e; margin: 0 0 12px;">
        Portfolio 2.0 · New Inquiry
      </p>
      <h2 style="margin: 0 0 16px;">${escapeHtml(data.subject)}</h2>
      <p style="margin: 0 0 6px;"><strong>From:</strong> ${escapeHtml(data.name)} (&lt;${escapeHtml(data.email)}&gt;)</p>
      <hr style="border: 0; border-top: 1px solid #ddd; margin: 16px 0;" />
      <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(data.message)}</p>
    </div>
  `;

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: data.subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Could not deliver your message right now. Please try again or use Compose a Detailed Email.",
        },
        { status: 502 },
      );
    }

    const result = (await resendResponse.json()) as { id?: string };
    return NextResponse.json({ ok: true, id: result.id ?? null }, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Network error while contacting the email service. Please try again or use Compose a Detailed Email.",
      },
      { status: 502 },
    );
  }
}
