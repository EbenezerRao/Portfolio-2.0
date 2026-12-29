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

  // Never return a fake 200 OK when the honeypot triggers — reject explicitly
  // so no real visitor can ever see a false success banner.
  if (data.honeypotTriggered) {
    console.warn("[/api/contact] Rejected submission: honeypot field populated.");
    return NextResponse.json(
      {
        ok: false,
        code: "SPAM_REJECTED",
        error:
          "We couldn't send your message. Please try again or use the detailed email option.",
      },
      { status: 400 },
    );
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
        code: "RATE_LIMITED",
        error:
          "Too many messages sent recently. Please wait a few minutes or use the detailed email option.",
      },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error(
      "[/api/contact] Email delivery unavailable: RESEND_API_KEY is not configured.",
    );
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_PROVIDER_UNCONFIGURED",
        error:
          "We couldn't send your message. Please try again or use the detailed email option.",
      },
      { status: 503 },
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_RECIPIENT;
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || DEFAULT_FROM;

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

    const rawResult = (await resendResponse.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
      name?: string;
    };

    if (!resendResponse.ok || !rawResult.id) {
      console.error("[/api/contact] Resend rejected email:", {
        status: resendResponse.status,
        errorName: rawResult.name ?? "unknown",
        errorMessage: rawResult.message ?? "no message ID returned",
      });
      return NextResponse.json(
        {
          ok: false,
          code: "PROVIDER_REJECTED",
          error:
            "We couldn't send your message. Please try again or use the detailed email option.",
        },
        { status: 502 },
      );
    }

    console.info("[/api/contact] Email accepted by Resend:", {
      messageId: rawResult.id,
      to: toEmail,
    });

    return NextResponse.json(
      {
        ok: true,
        accepted: true,
        messageId: rawResult.id,
      },
      { status: 200 },
    );
  } catch (err) {
    console.error("[/api/contact] Network error calling Resend:", err);
    return NextResponse.json(
      {
        ok: false,
        code: "PROVIDER_NETWORK_ERROR",
        error:
          "We couldn't send your message. Please try again or use the detailed email option.",
      },
      { status: 502 },
    );
  }
}
