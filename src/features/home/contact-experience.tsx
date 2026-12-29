"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from "lucide-react";

import { Button, ButtonLink } from "@/components/ui/button";
import { Heading, Label, Text } from "@/components/ui/typography";
import { CopyEmailButton } from "@/features/home/copy-email-button";
import { cn } from "@/lib/cn";
import {
  validateContactPayload,
  type ContactFieldErrors,
} from "@/lib/contact-validation";
import type { SocialLink } from "@/types/portfolio";

type ContactExperienceProps = {
  recipientEmail: string;
  availabilityLabel: string;
  socials: readonly SocialLink[];
};

type SubmitState = "idle" | "submitting" | "success" | "error";

export function ContactExperience({
  recipientEmail,
  availabilityLabel,
  socials,
}: ContactExperienceProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [hpRefToken, setHpRefToken] = useState(""); // non-autofillable honeypot

  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const detailedSubject = name.trim()
    ? `Portfolio Inquiry — ${name.trim()}`
    : "Portfolio Inquiry";
  const detailedMailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(detailedSubject)}`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitState === "submitting") return;

    const validation = validateContactPayload({
      name,
      email,
      subject,
      message,
      hp_ref_token: hpRefToken,
    });

    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setSubmitState("error");
      setFeedbackMessage("Please review the highlighted fields below.");
      return;
    }

    setFieldErrors({});
    setSubmitState("submitting");
    setFeedbackMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: validation.data.name,
          email: validation.data.email,
          subject: subject.trim(),
          message: validation.data.message,
          hp_ref_token: hpRefToken,
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        accepted?: boolean;
        messageId?: string;
        error?: string;
        fieldErrors?: ContactFieldErrors;
      };

      const providerAccepted =
        response.ok &&
        result.ok === true &&
        result.accepted === true &&
        typeof result.messageId === "string" &&
        result.messageId.length > 0;

      if (!providerAccepted) {
        if (result.fieldErrors) setFieldErrors(result.fieldErrors);
        setSubmitState("error");
        setFeedbackMessage(
          result.error ??
            "We couldn't send your message. Please try again or use the detailed email option.",
        );
        return;
      }

      // Clear form ONLY after confirmed provider acceptance with a message ID
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setHpRefToken("");
      setFieldErrors({});
      setSubmitState("success");
      setFeedbackMessage(
        "Your message has been submitted successfully. I'll get back to you soon.",
      );
    } catch {
      setSubmitState("error");
      setFeedbackMessage(
        "We couldn't send your message. Please try again or use the detailed email option.",
      );
    }
  }

  const isSubmitting = submitState === "submitting";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* ================= OPTION A: QUICK MESSAGE FORM ================= */}
      <div className="flex flex-col gap-6 rounded-md border-[1.5px] border-line bg-surface p-6 shadow-hard sm:p-8 lg:col-span-7">
        <div className="flex flex-col gap-2 border-b border-line-subtle pb-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Label tone="accent">Option A · Quick Message</Label>
            <span className="font-mono text-[0.6875rem] text-muted">
              Direct delivery · stays on site
            </span>
          </div>
          <Heading as="h3" size="heading" className="text-2xl">
            Send a message directly
          </Heading>
          <Text size="sm" tone="muted">
            Send a message directly through this portfolio.
          </Text>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          {/* Non-autofillable honeypot field hidden from real users */}
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="contact-hp-ref">Leave this field empty</label>
            <input
              id="contact-hp-ref"
              name="hp_ref_token"
              type="text"
              tabIndex={-1}
              autoComplete="new-password"
              data-lpignore="true"
              data-1p-ignore="true"
              value={hpRefToken}
              onChange={(e) => setHpRefToken(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="font-mono text-label uppercase text-muted"
              >
                Name <span className="text-accent">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                disabled={isSubmitting}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (fieldErrors.name) {
                    setFieldErrors((prev) => ({ ...prev, name: undefined }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={
                  fieldErrors.name ? "contact-name-error" : undefined
                }
                placeholder="Your name"
                className={cn(
                  "h-11 rounded-sm border bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-line focus:outline-none disabled:opacity-60",
                  fieldErrors.name ? "border-danger" : "border-line-subtle",
                )}
              />
              {fieldErrors.name && (
                <p
                  id="contact-name-error"
                  className="font-mono text-[0.6875rem] text-danger"
                >
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="font-mono text-label uppercase text-muted"
              >
                Email <span className="text-accent">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                disabled={isSubmitting}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (fieldErrors.email) {
                    setFieldErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={
                  fieldErrors.email ? "contact-email-error" : undefined
                }
                placeholder="you@example.com"
                className={cn(
                  "h-11 rounded-sm border bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-line focus:outline-none disabled:opacity-60",
                  fieldErrors.email ? "border-danger" : "border-line-subtle",
                )}
              />
              {fieldErrors.email && (
                <p
                  id="contact-email-error"
                  className="font-mono text-[0.6875rem] text-danger"
                >
                  {fieldErrors.email}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-subject"
              className="font-mono text-label uppercase text-muted"
            >
              Subject{" "}
              <span className="normal-case tracking-normal opacity-75">
                (optional)
              </span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              disabled={isSubmitting}
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                if (fieldErrors.subject) {
                  setFieldErrors((prev) => ({ ...prev, subject: undefined }));
                }
              }}
              aria-invalid={Boolean(fieldErrors.subject)}
              aria-describedby={
                fieldErrors.subject ? "contact-subject-error" : undefined
              }
              placeholder="Role, project idea, or collaboration"
              className={cn(
                "h-11 rounded-sm border bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 transition-colors focus:border-line focus:outline-none disabled:opacity-60",
                fieldErrors.subject ? "border-danger" : "border-line-subtle",
              )}
            />
            {fieldErrors.subject && (
              <p
                id="contact-subject-error"
                className="font-mono text-[0.6875rem] text-danger"
              >
                {fieldErrors.subject}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-message"
              className="font-mono text-label uppercase text-muted"
            >
              Message <span className="text-accent">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              disabled={isSubmitting}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (fieldErrors.message) {
                  setFieldErrors((prev) => ({ ...prev, message: undefined }));
                }
              }}
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={
                fieldErrors.message ? "contact-message-error" : undefined
              }
              placeholder="Tell me about what you're building or how I can help..."
              className={cn(
                "w-full resize-y rounded-sm border bg-background p-3.5 text-sm leading-relaxed text-foreground placeholder:text-muted/70 transition-colors focus:border-line focus:outline-none disabled:opacity-60",
                fieldErrors.message ? "border-danger" : "border-line-subtle",
              )}
            />
            {fieldErrors.message && (
              <p
                id="contact-message-error"
                className="font-mono text-[0.6875rem] text-danger"
              >
                {fieldErrors.message}
              </p>
            )}
          </div>

          {/* Feedback banner */}
          {feedbackMessage && submitState === "success" && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-start gap-2.5 rounded-sm border-l-4 border-success bg-surface-sunken p-3.5 text-sm text-foreground"
            >
              <CheckCircle2
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-success"
              />
              <span>{feedbackMessage}</span>
            </div>
          )}

          {feedbackMessage && submitState === "error" && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-sm border-l-4 border-danger bg-surface-sunken p-3.5 text-sm text-foreground"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-danger"
              />
              <span>{feedbackMessage}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <Button type="submit" variant="accent" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                  <span>Sending…</span>
                </>
              ) : (
                <>
                  <Send aria-hidden="true" className="size-4" />
                  <span>Send Message</span>
                </>
              )}
            </Button>

            <span className="font-mono text-[0.6875rem] text-muted">
              Delivered to {recipientEmail}
            </span>
          </div>
        </form>
      </div>

      {/* ================= OPTION B: DETAILED EMAIL + LINKS ================= */}
      <div className="flex flex-col justify-between gap-6 rounded-md border border-line-subtle bg-surface-sunken p-6 sm:p-8 lg:col-span-5">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2 border-b border-line-subtle pb-5">
            <Label tone="accent">Option B · Detailed Email</Label>
            <Heading as="h3" size="heading" className="text-2xl">
              Prefer your own email client?
            </Heading>
            <Text size="sm" tone="muted" className="leading-relaxed">
              Have something more detailed to discuss? Write a full email using
              your preferred email application.
            </Text>
          </div>

          <div className="flex flex-col gap-3 rounded-sm border border-line-subtle bg-surface p-4">
            <Label>Direct inbox</Label>
            <p className="break-all font-mono text-sm font-medium text-foreground">
              {recipientEmail}
            </p>
            <p className="font-mono text-[0.6875rem] text-muted">
              {availabilityLabel}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={detailedMailtoHref}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-sm border-[1.5px] border-line bg-foreground px-5 font-mono text-label uppercase text-background shadow-hard-sm transition-[translate,box-shadow] duration-200 ease-out-expo hover:-translate-y-0.5 hover:shadow-hard active:translate-0.5 active:shadow-none"
            >
              <Mail aria-hidden="true" className="size-4" />
              <span>Compose a Detailed Email</span>
            </a>
            <CopyEmailButton email={recipientEmail} />
          </div>
        </div>

        {/* Preserved verified social links */}
        <div className="flex flex-col gap-3 border-t border-line-subtle pt-5">
          <Label>Elsewhere</Label>
          <div className="flex flex-wrap gap-2.5">
            {socials.map((social) => (
              <ButtonLink
                key={social.href}
                href={social.href}
                external
                size="sm"
                variant="secondary"
              >
                {social.label}
              </ButtonLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
